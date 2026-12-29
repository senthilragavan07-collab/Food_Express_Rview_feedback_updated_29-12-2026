import mongoose from "mongoose";
const orderSchema = new mongoose.Schema({
  orderId: { type: String, required: true, unique: true },
  customerName: { type: String, required: true },
  mobile: { type: String, required: true },
  items: [{ foodId: Number, name: String, price: Number, quantity: Number }],
  subtotal: Number,
  deliveryCharge: Number,
  total: Number,
  paymentMethod: String,
  status: { type: String, default: "Placed" }
}, { timestamps: true });
export default mongoose.model("Order", orderSchema);
