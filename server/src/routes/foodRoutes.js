import { Router } from "express";
import { foods } from "../data/foods.js";
const router = Router();
router.get("/", (_req, res) => res.json(foods));
export default router;
