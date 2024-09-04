


const cloudinary = require("./cloudinaryConfig");
const { Readable } = require("stream");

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


module.exports = uploadImage;