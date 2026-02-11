const mongoose = require("mongoose");
const AutoIncrement = require("mongoose-sequence")(mongoose);

const orderSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    cartList: [],
    city: {
      type: String,
      required: true,
    },
    address: {
      type: String,
      required: true,
    },
    userName: {
      type: String,
      required: true,
    },
    email: {
      type: String,
    },
    gender: {
      type: String,
      default: "male",
    },
    phoneNumber: {
      type: String,
      required: true,
    },
    totalOrderPrice: {
      type: Number,
      required: true,
    },
    wantedDate: {
      type: Date,
    },
    orderState: {
      type: String,
      enum: ["pending", "approved", "shipped", "rejected", "returned"],
      default: "pending",
    },
    id: { type: Number, unique: true },
  },
  { timestamps: true }
);

orderSchema.plugin(AutoIncrement, { inc_field: "id", start_seq: 1050 });

orderSchema.index({
  user: 1,
  orderState: 1,
  userName: 1,
  email: 1,
  phoneNumber: 1,
  city: 1,
  id: 1,
});

const Order = mongoose.model("Order", orderSchema);
module.exports = Order;
