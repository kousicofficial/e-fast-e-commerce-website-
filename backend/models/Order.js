const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  items: [
    {
      productId: String,
      name: String,
      price: Number,
      quantity: Number,
    }
  ],
  totalAmount: { type: Number, required: true },
  delivery: {
    name: String,
    contact: String,
    address: String,
    landmark: String,
  },
paymentMode: {
  type: String,
  enum: ["COD", "UPI", "Card"],
  required: true,
},

 createdAt: { type: Date, default: Date.now },
});


module.exports = mongoose.model('Order', orderSchema);
