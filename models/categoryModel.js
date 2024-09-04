const mongoose = require("mongoose");

const categorySchema = new mongoose.Schema(
  {
    name: {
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

categorySchema.index({name : 1})

const Category = mongoose.model("Category", categorySchema);

module.exports = Category;
