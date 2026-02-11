const mongoose = require('mongoose');

const orderStateCountSchema = new mongoose.Schema({
  pending: {
    count: {
      type: Number,
      default: 0,
    },
    totalValue: {
      type: Number,
      default: 0,
    },
  },
  approved: {
    count: {
      type: Number,
      default: 0,
    },
    totalValue: {
      type: Number,
      default: 0,
    },
  },
  shipped: {
    count: {
      type: Number,
      default: 0,
    },
    totalValue: {
      type: Number,
      default: 0,
    },
  },
  rejected: {
    count: {
      type: Number,
      default: 0,
    },
    totalValue: {
      type: Number,
      default: 0,
    },
  },
  returned: {
    count: {
      type: Number,
      default: 0,
    },
    totalValue: {
      type: Number,
      default: 0,
    },
  },
});

const OrderStateCount = mongoose.model('OrderStateCount', orderStateCountSchema);

module.exports = OrderStateCount;
