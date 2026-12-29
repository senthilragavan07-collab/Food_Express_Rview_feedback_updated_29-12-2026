import { Router } from "express";
import Order from "../models/Order.js";
import { protect } from "../middleware/auth.js";
const router = Router();
router.post("/", protect, async (req, res) => {
  try {
    const { items, paymentMethod } = req.body;
    if (!Array.isArray(items) || items.length === 0) return res.status(400).json({ message: "Your cart is empty" });
    const cleanItems = items.map(i => ({
      foodId: Number(i.foodId), name: String(i.name), price: Number(i.price), quantity: Number(i.quantity)
    }));
    if (cleanItems.some(i => !Number.isFinite(i.price) || i.price < 0 || !Number.isInteger(i.quantity) || i.quantity < 1)) {
      return res.status(400).json({ message: "Invalid cart items" });
    }
    const subtotal = cleanItems.reduce((sum, i) => sum + i.price * i.quantity, 0);
    const deliveryCharge = subtotal > 0 ? 40 : 0;
    const order = await Order.create({
      orderId: `FE${Date.now().toString().slice(-8)}`,
      customerName: req.user.name, mobile: req.user.mobile, items: cleanItems,
      subtotal, deliveryCharge, total: subtotal + deliveryCharge,
      paymentMethod: paymentMethod || "Cash"
    });
    res.status(201).json(order);
  } catch (error) { res.status(500).json({ message: "Could not place order", error: error.message }); }
});
router.get("/my", protect, async (req, res) => {
  const orders = await Order.find({ mobile: req.user.mobile }).sort({ createdAt: -1 });
  res.json(orders);
});
export default router;
