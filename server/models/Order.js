const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema({
  companyName: String,
  productName: String,
  quantity: Number,
  rate: Number,
  gst: Number,
  totalAmount: Number,

  paidAmount: {
    type: Number,
    default: 0
  },

  paymentStatus: {
    type: String,
    default: "Pending"
  },

  status: {
    type: String,
    default: "RFQ",
  },
});

module.exports = mongoose.model("Order", orderSchema);