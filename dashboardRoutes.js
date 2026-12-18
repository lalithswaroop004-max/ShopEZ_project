
import express from "express";
import { getSummary } from "../controllers/dashboardController.js";
import {
  protect,
  authorize
} from "../middleware/authMiddleware.js";

const router = express.Router();

router.get(
  "/summary",
  protect,
  authorize("admin", "seller"),
  getSummary
);

export default router;
