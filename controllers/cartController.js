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

// exports.addItemToCart = async (req, res) => {
//   const { productId, quantity, color, size } = req.body;

//   if (!productId) {
//     return res.status(400).json({ message: "product id is required" });
//   }

//   const user = req.user;
//   if (!user) {
//     return res.status(404).json({ message: "user not found" });
//   }

//   const existingCartItem = user.cartList.find(
//     (item) => item.product.toString() === productId
//   );

//   if (existingCartItem) {
//     existingCartItem.quantity = quantity;
//     existingCartItem.color = color;
//     existingCartItem.size = size;
//   } else {
//     user.cartList.push({ product: productId, quantity, color, size });
//   }

//   user.wishList = user.wishList.filter(
//     (item) => item.product.toString() !== productId
//   );

//   await User.updateOne(
//     { visitor: user.visitor },
//     { cartList: user.cartList, wishList: user.wishList }
//   );

//   req.session.user = user;
//   res.status(200).json({ message: "Item added to cart", cart: user.cartList });
// };

// exports.removeItemFromCart = async (req, res) => {
//   const { productId } = req.body;

//   if (!productId) {
//     return res.status(400).json({ message: "product id is required" });
//   }

//   const user = req.user;
//   if (!user) {
//     return res.status(404).json({ message: "User not found" });
//   }

//   user.cartList = user.cartList.filter(
//     (item) => !(item.product.toString() === productId)
//   );

//   await User.updateOne({ visitor: user.visitor }, { cartList: user.cartList });

//   req.session.user = user;

//   res
//     .status(200)
//     .json({ message: "Item removed from cart", cart: user.cartList });
// };
