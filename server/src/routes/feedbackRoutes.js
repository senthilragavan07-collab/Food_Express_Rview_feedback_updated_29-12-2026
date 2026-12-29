import { Router } from "express";
import Feedback from "../models/Feedback.js";
import { protect } from "../middleware/auth.js";
const router = Router();
router.get("/", async (_req, res) => {
  const reviews = await Feedback.find().sort({ createdAt: -1 }).limit(50);
  res.json(reviews);
});
router.post("/", protect, async (req, res) => {
  const rating = Number(req.body.rating);
  const review = String(req.body.review || "").trim();
  if (!Number.isInteger(rating) || rating < 1 || rating > 5) return res.status(400).json({ message: "Please select a rating from 1 to 5" });
  if (!review) return res.status(400).json({ message: "Please enter your review" });
  if (review.length > 1000) return res.status(400).json({ message: "Review must be under 1000 characters" });
  const saved = await Feedback.create({ customerName: req.user.name, rating, review });
  res.status(201).json(saved);
});
export default router;
