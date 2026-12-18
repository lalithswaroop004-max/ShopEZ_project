
import express from "express";
import {
  createOrder,
  getMyOrders,
  getOrders,
  updateOrderStatus
} from "../controllers/orderController.js";
import {
  protect,
  authorize
} from "../middleware/authMiddleware.js";

const router = express.Router();

router.post(
  "/",
  protect,
  authorize("customer"),
  createOrder
);

router.get("/my", protect, getMyOrders);

router.get(
  "/",
  protect,
  authorize("admin", "seller", "delivery"),
  getOrders
);

router.patch(
  "/:id/status",
  protect,
  authorize("admin", "delivery"),
  updateOrderStatus
);

export default router;
