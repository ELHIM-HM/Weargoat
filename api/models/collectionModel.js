const mongoose = require("mongoose");

const collectionSchema = new mongoose.Schema(
  {
    collectionAr: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },
    collectionFr: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },
    collectionEn: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },
    image: {
      type: String, // URL or path to the image
      required: true,
    },
    totalProducts: {
      type: Number,
      default: 0,
    },
    status: {
      type: Boolean,
      default: true,
    },
  },
  { timestamps: true }
);

collectionSchema.index({ collectionEn: 1 });

const Collection = mongoose.model("Collection", collectionSchema);

module.exports = Collection;
