const bcrypt = require("bcrypt");
const { validationResult } = require("express-validator");
const jwt = require("jsonwebtoken");

const Admin = require("./../models/adminModel");
const cloudinary = require("./../utils/cloudinaryConfig");
const { Readable } = require("stream");
const User = require("../models/userModel");
// Helper function to upload an image using buffer

const uploadImage = (fileBuffer) => {
  return new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      { resource_type: "image" },
      (error, result) => {
        if (error) reject(error);
        else resolve(result.secure_url);
      }
    );

    // Convert buffer to readable stream
    const readableStream = new Readable();
    readableStream.push(fileBuffer);
    readableStream.push(null); // End of stream

    // Pipe the readable stream to Cloudinary upload stream
    readableStream.pipe(stream);
  });
};

exports.registration = async (req, res) => {
  const errors = validationResult(req);
  const { fullName, email, password } = req.body;
  const existingAdmin = await Admin.findOne({ email });
  if (existingAdmin) {
    return res
      .status(400)
      .json({ errors: [{ path: "email", msg: "Email is already in use" }] });
  }
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  // if (!req.file) {
  //   return res.status(400).json({ errors: "admin image is required" });
  // }

  const hashedPassword = await bcrypt.hash(password, 15);

  // const imageUrl = await uploadImage(req.file.buffer);

  const newAdmin = new Admin({
    fullName,
    email,
    password: hashedPassword,
    // image: imageUrl,
  });

  await newAdmin.save();
  res.status(201).json({ message: "Admin account created seccussfuly" });
};

exports.login = async (req, res) => {
  const { email, password } = req.body;

  const admin = await Admin.findOne({ email });
  if (!admin) {
    console.log("invalid email");
    return res.status(401).json({
      errors: [
        {
          msg: "Invalid email or password",
        },
      ],
    });
  }

  const isMatch = await admin.comparePassword(password);
  if (!isMatch) {
    console.log("invalid password");
    return res.status(401).json({
      errors: [
        {
          msg: "Invalid email or password",
        },
      ],
    });
  }

  const payload = {
    id: admin._id,
    username: admin.fullName,
    role: "admin",
  };

  const accessToken = jwt.sign(
    payload,
    process.env.ACCESS_TOKEN_SECRET,
    { expiresIn: 900 } // do 15 min for production
  );
  const refreshToken = jwt.sign(payload, process.env.REFRESH_TOKEN_SECRET, {
    expiresIn: "24h",
  });

  admin.refreshToken = refreshToken;
  await admin.save();

  res.cookie("jwt", refreshToken, {
    httpOnly: true,
    maxAge: 24 * 60 * 60 * 1000,
    secure: process.env.NODE_ENV === "production" ? true : false, // to serve only https
  });

  console.log("connection secced");

  res.status(200).json({
    message: "Login successful",
    accessToken,
    admin: {
      id: admin._id,
      name: admin.fullName,
      role: "admin",
    },
  });
};

exports.logout = async (req, res) => {
  const cookies = req.cookies;
  if (!cookies?.jwt) {
    return res.sendStatus(204); // ok , but no contnte to send
  }

  const refreshToken = cookies.jwt;

  const admin = await Admin.findOne({ refreshToken });
  if (!admin) {
    res.clearCookie("jwt", {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production" ? true : false, // to serve only https
    });

    return res.sendStatus(204);
  }

  admin.refreshToken = null;
  await admin.save();
  res.clearCookie("jwt", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production" ? true : false, // to serve only https
  });

  return res.sendStatus(204);
};

exports.handleRefreshToken = async (req, res) => {
  const cookies = req.cookies;
  if (!cookies?.jwt)
    return res.status(401).json({ message: "no cookie exist!" });

  const refreshToken = cookies.jwt;

  const admin = await Admin.findOne({ refreshToken });
  if (!admin)
    return res.satus({
      message: `admin with token : ${refreshToken} : not found`,
    });

  jwt.verify(refreshToken, process.env.REFRESH_TOKEN_SECRET, (err, decoded) => {
    if (err || admin.fullName !== decoded.username)
      return res
        .status(403)
        .json({ message: "invalid refresh token or username are deferete" });

    const payload = {
      id: admin._id,
      username: admin.fullName,
      role: "admin",
    };

    const accessToken = jwt.sign(
      payload,
      process.env.ACCESS_TOKEN_SECRET,
      { expiresIn: 900 } // do 15 min for production
    );
    res.status(200).json({
      message: "refresh Token successful",
      accessToken,
    });
  });
};

// if you have any error with the cookie : add to cookie options

// sameSite : 'None'
