const mongoose = require("mongoose");

const cartItemSchema = require("./cartShema");

const userSchema = new mongoose.Schema(
  {
    isActive: {
      type: Boolean,
      default: false,
    },
    type: {
      type: String,
      default: "visitor", // visitor
    },
    gender: {
      type: String,
      default: "",
    },
    cartList: [cartItemSchema],
    wishList: [{type : mongoose.Schema.Types.ObjectId , ref : 'Product'}],
    orderHistory: [
      { orderId: { type: mongoose.Schema.Types.ObjectId, ref: "Order" } },
    ],
  },
  { timestamps: true }
);

userSchema.index({ isActive: 1, role: 1 });

const User = mongoose.model("User", userSchema);

module.exports = User;
