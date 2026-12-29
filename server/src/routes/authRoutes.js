import { Router } from "express";
import jwt from "jsonwebtoken";
const router = Router();
const DEMO_MOBILE = "9876543210";
const DEMO_PASSWORD = "1234";

router.post("/login", (req, res) => {
  const { name, mobile, password } = req.body;
  if (!name?.trim()) return res.status(400).json({ message: "Enter your name" });
  if (mobile !== DEMO_MOBILE || password !== DEMO_PASSWORD) {
    return res.status(401).json({ message: "Invalid login. Demo: 9876543210 / 1234" });
  }
  const user = { name: name.trim(), mobile };
  const token = jwt.sign(user, process.env.JWT_SECRET, { expiresIn: "8h" });
  res.json({ token, user });
});
export default router;
