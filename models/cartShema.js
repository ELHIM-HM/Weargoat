const mongoose = require("mongoose");

const cartItemSchema = new mongoose.Schema(
  {
    product: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Product",
      required: true,
    },
    quantity: {
      type: Number,
      default: 1,
      min: 1,
    },
    color: {
      type: String,
      default: "black",
    },
    size: {
      type: String,
      default: "L",
    },
    fit: {
      type: String,
      default: "normal",
    },
    black : {
      type : String,
      
    },
    white : {
      type :String,
    },
    price : {
      type : Number,
    }
  }
);

module.exports = cartItemSchema;
