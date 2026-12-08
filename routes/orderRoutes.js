import express from "express";
const router = express.Router();
import { placeOrder, getUserOrders } from "../controllers/orderController.js";
import { protect } from "../middleware/authMiddleware.js";

router.post("/", protect, placeOrder);
router.get("/", protect, getUserOrders);

export default router;
