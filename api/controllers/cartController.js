const Product = require("../models/productModel");
const User = require("../models/userModel");
const mongoose = require("mongoose");

exports.getCartList = async (req, res) => {
  const userId = req.params.id;
  const user = await User.findById(userId)
  res.status(200).json(user.cartList);
};

exports.getCartListLength = async (req, res) => {
  const userId = req.params.id;

  // Aggregate pipeline to count the items in cartList
  const result = await User.aggregate([
    { $match: { _id: new mongoose.Types.ObjectId(userId) } },
    { $project: { cartListLength: { $size: "$cartList" } } },
  ]);

  if (result.length === 0) {
    return res.status(404).json({ message: "User not found" });
  }

  res.status(200).json( result[0].cartListLength);
};
