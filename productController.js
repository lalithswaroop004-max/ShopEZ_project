
import Product from "../models/Product.js";
import StockLog from "../models/StockLog.js";

export async function getProducts(req, res, next) {
  try {
    const { search } = req.query;
    const filter = { isActive: true };

    if (search) {
      filter.name = { $regex: search, $options: "i" };
    }

    const products = await Product.find(filter)
      .populate("category", "name")
      .sort({ createdAt: -1 });

    res.json(products);
  } catch (error) {
    next(error);
  }
}

export async function getProduct(req, res, next) {
  try {
    const product = await Product.findById(req.params.id);

    if (!product || !product.isActive) {
      return res.status(404).json({
        message: "Product not found"
      });
    }

    res.json(product);
  } catch (error) {
    next(error);
  }
}

export async function createProduct(req, res, next) {
  try {
    const { name, description, price, image, stock } = req.body;

    const product = await Product.create({
      name,
      description,
      price,
      image,
      stock: stock || 0,
      seller: req.user.role === "seller" ? req.user._id : null
    });

    if (product.stock > 0) {
      await StockLog.create({
        product: product._id,
        changedBy: req.user._id,
        change: product.stock,
        reason: "Initial stock"
      });
    }

    res.status(201).json(product);
  } catch (error) {
    next(error);
  }
}

export async function updateProduct(req, res, next) {
  try {
    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({
        message: "Product not found"
      });
    }

    if (
      req.user.role === "seller" &&
      String(product.seller) !== String(req.user._id)
    ) {
      return res.status(403).json({
        message: "You cannot edit this product"
      });
    }

    Object.assign(product, req.body);
    await product.save();

    res.json(product);
  } catch (error) {
    next(error);
  }
}

export async function deleteProduct(req, res, next) {
  try {
    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({
        message: "Product not found"
      });
    }

    if (
      req.user.role === "seller" &&
      String(product.seller) !== String(req.user._id)
    ) {
      return res.status(403).json({
        message: "You cannot delete this product"
      });
    }

    product.isActive = false;
    await product.save();

    res.json({ message: "Product removed successfully" });
  } catch (error) {
    next(error);
  }
}
