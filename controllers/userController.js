const User = require("./../models/userModel");
const Product = require("./../models/productModel");

// const { check, validationResult } = require("express-validator");

exports.getCustomers = async (req, res) => {
  const { page = 1, limit = 5 } = req.query;
  const customers = await User.find({ type: "customer" })
    .sort({ isActive: -1 })
    .skip((page - 1) * limit)
    .limit(parseInt(limit))
    .populate({
      path: "wishList.product",
      select: { title: 1, _id: 0, image: "$images.black.front" },
    })
    .populate({
      path: "cartList.product",
      select: {
        title: 1,
        _id: 0,
        black: "$images.black.front",
        white: "$images.white.front",
        price: 1,
      },
    })
    .populate({
      path: "orderHistory.orderId",
      select: {
        userName: 1,
        orderState: 1,
        totalOrderPrice: 1,
        cartList: 1,
      },
    });

  res.status(200).json({ customers });
};

exports.getVisitors = async (req, res) => {
  const { page = 1, limit = 5 } = req.query;
  const visitors = await User.find({ type: "visitor" })
    .sort({ isActive: -1 })
    .skip((page - 1) * limit)
    .limit(parseInt(limit))
    .populate({
      path: "wishList.product",
      select: { title: 1, _id: 0, image: "$images.black.front" },
    })
    .populate({
      path: "cartList.product",
      select: {
        title: 1,
        _id: 0,
        black: "$images.black.front",
        white: "$images.white.front",
      },
    })
    .populate({
      path: "orderHistory.orderId",
      select: {
        userName: 1,
        orderState: 1,
        totalOrderPrice: 1,
        cartList: 1,
      },
    });

  res.status(200).json({ visitors });
};

exports.getCount = async (req, res) => {
  const totalCustomers = await User.countDocuments({ type: "customer" });
  const totalVisitors = await User.countDocuments({ type: "visitor" });
  const totalMales = await User.countDocuments({
    type: "customer",
    gender: "male",
  });
  const totalFemales = await User.countDocuments({
    type: "customer",
    gender: "female",
  });

  res
    .status(200)
    .json({ totalCustomers, totalVisitors, totalMales, totalFemales });
};

exports.updateUserData = async (req, res) => {
  const userId = req.params.id;
  const { wishList, cartList } = req.body;

  console.log("wishList update received: ", wishList);
  console.log("cartList update received: ", cartList);
  console.log("user id  received: ", userId);

  if (!userId) {
    return res.status(404).json({ message: "user id is requred" });
  }

  const user = await User.findByIdAndUpdate(userId, {
    cartList: cartList || [],
    wishList: wishList || [],
  });

  if (!user) {
    return res.status(404).json({ message: "user not found" });
  }

  res.status(200).json({ message: "Data updated successfully" });
};

exports.getProductList = async (req, res) => {
  const { productIds } = req.query;

  console.log("recived products ids : ", productIds);

  if (!Array.isArray(productIds) || productIds.length === 0) {
    return res.status(400).json({ message: "No product Ids provided" });
  }

  const ids = productIds.map((item) => item.product);

  const products = await Product.find().where("_id").in(ids).exec();

  const sortedProducts = ids.map((id) =>
    products.find((product) => product._id.toString() === id)
  );

  res.status(200).json({ products: sortedProducts });
};

exports.totalActiveUser = async (req, res) => {
  const totalActiveUsers = await User.countDocuments({
    isActive: true,
  });
  res.status(200).json({ totalActiveUsers });
};

exports.createUser = async (req, res) => {
  const newUser = new User();
  await newUser.save();
  res.status(201).json({ user_id: newUser._id });
};


// exports.getUserdata = async (req, res) => {
//   const userId = req.params.id;

//   const user = await User.findById(userId);

//   if (!user) {
//     return res.status(404).json({ message: "user not found for the id" });
//   }

//   res.status(200).json({
//     cartList: user.cartList,
//     wishList: user.wishList,
//   });
// };

