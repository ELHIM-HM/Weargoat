const express = require("express");

const {
  createOrder,
  getAllOrders,
  updateOrderState,
} = require("./../controllers/orderConrtoller");
const upload = require("./../utils/fileUpload");

const router = express.Router();

router.route("/:id").post(createOrder).get(getAllOrders);
router.route("/:orderId").put(updateOrderState);

module.exports = router;
