// require('dotenv-safe').config() // cheack if all neccessary env variable are exist

const dotenv = require("dotenv");
const mongoose = require("mongoose");
const http = require("http");
const { Server } = require("socket.io");
const jwt = require("jsonwebtoken");
const User = require("./models/userModel");

dotenv.config({ path: "./config.env" });

const app = require("./app");

const DB = process.env.DATABASE;

mongoose.set("strictPopulate", false);

// DB CONNECTION

mongoose
  .connect(DB)
  .then((con) => {
    console.log("DB CONNECTION SECCESSFUL");
  })
  .catch((err) => {
    console.log(err);
    console.log("DB IS NOT CONNECTED");
  });

const PORT = process.env.port || 3000;
const expressServer = app.listen(PORT, () => {
  console.log(`server running on port ${PORT}`);
});

// socket configuration :

const io = new Server(expressServer, {
  cors: {
    origin: [
      "http://localhost:5173",
      "http://127.0.0.1:5173",
      "http://localhost:5174",
      "http://127.0.0.1:5174",
      "https://weargoat.store",
      "https://www.weargoat.store"
      
    ],
    methods: ["GET", "POST"],
  },
});

// handle socket connection
io.on("connection", (socket) => {
  socket.on("userInfo", async (data) => {
    console.log("client connected");
    const { userId } = data;
    console.log("user info received :", userId);
    socket.userId = userId;
    // notify admin with connected users

    try {
      await User.findByIdAndUpdate(userId, { isActive: true });

      io.to("adminRoom").emit("userConnected", { userId });
    } catch (err) {
      console.log("error updating user status : ", err);
    }
  });

  // listen for event to join admin room

  socket.on("joinAdminRoom",  ({ token }) => {
    console.log("admin trying to connect to admin room!");

    if (token) {
      jwt.verify(token, process.env.ACCESS_TOKEN_SECRET, (err, decoded) => {
        if (err) {
          console.log("invalid token");
          return socket.emit("unauthorized", {
            message: "invalid token",
          });
        }
        socket.user = decoded;
      });

      if (socket.user && socket.user.role === "admin") {
        socket.join("adminRoom");
        console.log("admin joined to adminRoom");
      } else {
        console.log("Unauthorized access: Not an admin");
        socket.emit("unauthorized", {
          message: "Only admins can join this room.",
        });
      }
    }
  });

  



  socket.on("disconnect", async () => {
    if (socket.userId) {
      console.log("client disconnected : ", socket.userId);
      try {
        await User.findByIdAndUpdate(socket.userId, { isActive: false });
        io.to("adminRoom").emit("userDisconnected", { userId: socket.userId });
      } catch (err) {
        console.error("Error updating user status:", err);
      }
    } else {
      console.log("No userId available for disconnected socket:", socket.id);
    }
  });
});

app.set("io", io);
