
import express from "express";
import {
  getProducts,
  getProduct,
  createProduct,
  updateProduct,
  deleteProduct
} from "../controllers/productController.js";
import {
  protect,
  authorize
} from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/", getProducts);
router.get("/:id", getProduct);

router.post(
  "/",
  protect,
  authorize("admin", "seller"),
  createProduct
);

router.put(
  "/:id",
  protect,
  authorize("admin", "seller"),
  updateProduct
);

router.delete(
  "/:id",
  protect,
  authorize("admin", "seller"),
  deleteProduct
);

export default router;
