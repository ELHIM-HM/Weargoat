const mongoose = require("mongoose");

const categorySchema = new mongoose.Schema(
  {
    categoryAr: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },
    categoryFr: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },
    categoryEn: {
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
    status : {
        type : Boolean,
        default : true,
    }
  },
  { timestamps: true }
);

categorySchema.index({categoryEn : 1})

const Category = mongoose.model("Category", categorySchema);

module.exports = Category;
