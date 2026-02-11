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

// ================= this code is used to create site map ======================================================
// const fs = require("fs");
// const { SitemapStream, streamToPromise } = require("sitemap");

// // Function to generate dynamic sitemap with hreflang links
// async function generateDynamicSitemap() {
//   try {
//     // Fetch product data from your database
//     const products = await mongoose.model("Product").find().select("slug"); // Adjust as needed

//     // Create a sitemap stream
//     const sitemap = new SitemapStream({
//       hostname: "https://www.weargoat.store",
//     });

//     // Add product pages for each language
//     products.forEach((product) => {
//       const slug = product.slug;
//       sitemap.write({
//         url: `/products/${slug}`,
//         changefreq: "weekly",
//         priority: 1.0,
//         links: [
//           { lang: "en", url: `https://www.weargoat.store/en/products/${slug}` },
//           { lang: "ar", url: `https://www.weargoat.store/ar/products/${slug}` },
//           { lang: "fr", url: `https://www.weargoat.store/fr/products/${slug}` },
//         ],
//       });
//     });

//     sitemap.end();

//     // Convert the sitemap to XML and save it to a file
//     const xml = await streamToPromise(sitemap).then((sm) => sm.toString());
//     fs.writeFileSync("public/sitemap-products.xml", xml);
//     console.log("Dynamic sitemap for products with hreflang generated.");
//   } catch (err) {
//     console.error("Error generating dynamic sitemap:", err);
//   }
// }

// // Call the function to generate the sitemap
// generateDynamicSitemap();

// =================================== this code is used to create site map ======================================================

// socket configuration :

const io = new Server(expressServer, {
  cors: {
    origin: [
      "http://localhost:5173",
      "http://127.0.0.1:5173",
      "http://localhost:5174",
      "http://127.0.0.1:5174",
      "https://weargoat.store",
      "https://www.weargoat.store",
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

  socket.on("joinAdminRoom", ({ token }) => {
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
