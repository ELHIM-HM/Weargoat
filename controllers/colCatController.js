const cloudinary = require("./../utils/cloudinaryConfig");
const { Readable } = require("stream");
const Category = require("./../models/categoryModel");
const Collection = require("./../models/collectionModel");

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

exports.createCategory = async (req, res) => {
  const { categoryAr, categoryFr, categoryEn, status } = req.body;

  if (!categoryAr || !categoryFr || !categoryEn) {
    return res
      .status(404)
      .json({ message: " all cateogory translation name are  requred" });
  }

  if (!req.file) {
    return res.status(404).json({ message: " category image is requred" });
  }

  const imageUrl = await uploadImage(req.file.buffer);

  const categoryExist = await Category.findOne({ categoryEn });

  if (categoryExist)
    return res.status(404).json({ message: " category is already exist" });

  const newCategory = new Category({
    categoryAr,
    categoryFr,
    categoryEn,
    status,
    image: imageUrl,
  });

  await newCategory.save();

  res.status(201).json({ category: newCategory });
};

exports.createCollection = async (req, res) => {
  const { collectionAr, collectionFr, collectionEn, status } = req.body;

  if (!collectionEn) {
    return res.status(404).json({ message: " collection name is requred" });
  }

  if (!req.file) {
    return res.status(404).json({ message: " collection image is requred" });
  }

  const categoryExist = await Collection.findOne({ collectionEn });

  if (categoryExist)
    return res.status(404).json({ message: " collection is already exist" });

  const imageUrl = await uploadImage(req.file.buffer);

  const newCollection = new Collection({
    collectionAr,
    collectionFr,
    collectionEn,
    status,
    image: imageUrl,
  });

  await newCollection.save();

  res.status(201).json({ category: newCollection });
};

exports.getCategorys = async (req, res) => {
  const { page = 1, limit = 5 } = req.query;

  const categorys = await Category.find()
    .sort({ createdAt: -1 })
    .skip((page - 1) * limit)
    .limit(parseInt(limit));
  const total = await Category.countDocuments();
  res
    .status(200)
    .json({ total, categorys, totalPages: Math.ceil(total / limit) });
};

exports.getCollections = async (req, res) => {
  const { page = 1, limit = 5 } = req.query;
  const collections = await Collection.find()
    .sort({ createdAt: -1 })
    .skip((page - 1) * limit)
    .limit(parseInt(limit));
  const total = await Collection.countDocuments();
  res
    .status(200)
    .json({ total, collections, totalPages: Math.ceil(total / limit) });
};

exports.getCollectionsNames = async (req, res) => {
  const names = await Collection.find(
    { status: true },
    { collectionAr: 1, collectionFr: 1, collectionEn: 1, _id: 0 }
  );
  res.status(200).json({ names });
};

exports.getCategorsNames = async (req, res) => {
  const names = await Category.find(
    { status: true },
    { categoryAr: 1, categoryFr: 1, categoryEn: 1, _id: 0 }
  );
  res.status(200).json({ names });
};

exports.updateCategory = async (req, res) => {
  const { id } = req.params;
  const { status } = req.body;
  let imageUrl;

  if (req.file) {
    imageUrl = await uploadImage(req.file.buffer);
  }

  const updateData = {};
  if (typeof status !== "undefined") {
    updateData.status = status;
  }

  if (imageUrl) {
    updateData.image = imageUrl;
  }

  await Category.findByIdAndUpdate(id, updateData);

  res.status(200).json({ message: "category updated with seccuss" });
};
exports.updateCollection = async (req, res) => {
  const { id } = req.params;
  const { status } = req.body;
  let imageUrl;

  console.log("status : ", status);

  if (req.file) {
    imageUrl = await uploadImage(req.file.buffer);
  }

  const updateData = {};

  if (typeof status !== "undefined") {
    if (status === "true" || status === true) {
      updateData.status = true;
    } else if (status === "false" || status === false) {
      updateData.status = false;
    } else {
      return res.status(400).json({ message: "Invalid status value" });
    }
  }

  if (imageUrl) {
    updateData.image = imageUrl;
  }

  await Collection.findByIdAndUpdate(id, updateData);

  res.status(200).json({ message: "collection updated with seccuss" });
};
