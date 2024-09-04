const Order = require("./../models/orderModel.js");
const User = require("./../models/userModel.js");
const OrderStateCount = require("./../models/orderStateCountModel.js");
const mongoose = require("mongoose");
const Product = require("../models/productModel.js");
const uploadImage = require("./../utils/uploadImagesToCloudinary.js");

exports.createOrder = async (req, res) => {
  const { cartList, customs = [], userData, totalOrderPrice } = req.body;
  const userId = req.params.id;

  const user = await User.findById(userId);

  const fullCart = [];

  if (customs.length > 0) {
    fullCart.push(...customs);
  }

  console.log('cart List : ',cartList);
  if (cartList.length > 0) {
    fullCart.push(...cartList);
  }

  console.log("fullcart  : ", fullCart);

  const newOrder = new Order({
    user: userId,
    cartList: fullCart,
    city: userData.city,
    address: userData.address,
    userName: userData.userName,
    gender: userData.gender,
    email: userData.email,
    phoneNumber: userData.phoneNumber,
    totalOrderPrice: totalOrderPrice,
  });

  const savedOrder = await newOrder.save();

  if(user){
    user.orderHistory.push({ orderId: savedOrder._id });
    user.cartList = [];
    await user.save({ validateModifiedOnly: true });

  }


  await OrderStateCount.findOneAndUpdate(
    {},
    { $inc: { "pending.count": 1, "pending.totalValue": totalOrderPrice } },
    { upsert: true }
  );

  // notify the admin that a new order is created
  const io = req.app.get("io");
  if (io) {
    io.to("adminRoom").emit("newOrder", { type: "newOrder" });
    console.log("send event to adminRoom");
  } else {
    console.error("Socket.io instance is not available");
  }

  res.status(201).json({ id: savedOrder.id, date: savedOrder.createdAt });
};

exports.getAllOrders = async (req, res) => {
  const {
    page = 1,
    limit = 5,
    sortBy = "createdAt",
    order = "desc",
    filterByStatus,
  } = req.query;

  const query = filterByStatus ? { orderState: filterByStatus } : {};

  const totalOrders = await Order.countDocuments(query);

  const orders = await Order.find(query)
    .populate("cartItems.product")
    .sort({ [sortBy]: order })
    .skip((page - 1) * limit)
    .limit(parseInt(limit));

  res.status(200).json({
    totalOrders,
    totalPages: Math.ceil(totalOrders / limit),
    currentPage: parseInt(page),
    orders,
  });
};

exports.updateOrderState = async (req, res) => {
  const orderId = req.params.id;
  const { newState } = req.body;

  console.log("receved updata state : ", newState);

  const order = await Order.findById(orderId);
  if (!order) {
    return res.status(404).json({ message: "order not found" });
  }

  const previousState = order.orderState;
  const totalOrderPrice = order.totalOrderPrice;
  order.orderState = newState;
  await order.save();

  if (newState === "shipped") {
    const user = await User.findById(order.user);
    if (user && user.type !== "customer") {
      user.type = "customer";
      user.gender = order?.gender;
      await user.save();
    }

    // update each prdocut in the cartList salse count in db
    const operations = order.cartList.map((cartItem) => ({
      updateOne: {
        filter: { _id: new mongoose.Types.ObjectId(cartItem.productId) },
        update: { $inc: { sales: cartItem.quantity } },
      },
    }));

    if (operations.length > 0) {
      const result = await Product.bulkWrite(operations);
      console.log(` products sales updated successfully.`);
    } else {
      console.log("No products to update.");
    }
  }

  if (previousState !== newState) {
    await OrderStateCount.findOneAndUpdate(
      { _id: "66c24452319fd7f9e67534b1" },
      {
        $inc: {
          [`${previousState}.count`]: -1,
          [`${previousState}.totalValue`]: -totalOrderPrice,
        },
      }
    );

    await OrderStateCount.findOneAndUpdate(
      { _id: "66c24452319fd7f9e67534b1" },
      {
        $inc: {
          [`${newState}.count`]: 1,
          [`${newState}.totalValue`]: totalOrderPrice,
        },
      },
      { upsert: true }
    );
  }

  res.status(200).json({ message: "order state updated" });
};

exports.getOrdersStateCounte = async (req, res) => {
  const stateCounts = await OrderStateCount.findOne({});

  res.status(200).json({
    stateCounts,
  });
};

exports.searchOrders = async (req, res) => {
  const { query, limit = 5, page = 1 } = req.query;

  const queryObj = {};

  if (isNaN(query)) {
    const regex = new RegExp(`^${query}`, "i");
    queryObj.$or = [{ userName: regex }, { email: regex }, { city: regex }];
  } else {
    queryObj.$or = [
      { id: Number(query) },
      { phoneNumber: new RegExp(`^${query}`, "i") },
    ];
  }

  const orders = await Order.find(queryObj)
    .sort({ createdAt: -1 })
    .skip((page - 1) * limit)
    .limit(parseInt(limit));

  const totalOrders = await Order.countDocuments(queryObj);

  res.status(200).json({ totalOrders: totalOrders, orders });
};
