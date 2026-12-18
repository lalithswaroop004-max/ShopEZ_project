
import Order from "../models/Order.js";
import Product from "../models/Product.js";
import StockLog from "../models/StockLog.js";

export async function createOrder(req, res, next) {
  try {
    const { items, shippingAddress } = req.body;

    if (!items?.length || !shippingAddress) {
      return res.status(400).json({
        message: "Cart and address are required"
      });
    }

    const orderItems = [];
    let totalAmount = 0;

    for (const item of items) {
      const product = await Product.findById(item.productId);
      const quantity = Number(item.quantity);

      if (!product || !product.isActive) {
        return res.status(400).json({
          message: "Product unavailable"
        });
      }

      if (
        !Number.isInteger(quantity) ||
        quantity < 1 ||
        product.stock < quantity
      ) {
        return res.status(400).json({
          message: `Insufficient stock for ${product.name}`
        });
      }

      product.stock -= quantity;
      await product.save();

      await StockLog.create({
        product: product._id,
        changedBy: req.user._id,
        change: -quantity,
        reason: "Order placed"
      });

      orderItems.push({
        product: product._id,
        name: product.name,
        price: product.price,
        quantity
      });

      totalAmount += product.price * quantity;
    }

    const order = await Order.create({
      customer: req.user._id,
      items: orderItems,
      totalAmount,
      shippingAddress
    });

    res.status(201).json(order);
  } catch (error) {
    next(error);
  }
}

export async function getMyOrders(req, res, next) {
  try {
    const orders = await Order.find({
      customer: req.user._id
    }).sort({ createdAt: -1 });

    res.json(orders);
  } catch (error) {
    next(error);
  }
}

export async function getOrders(req, res, next) {
  try {
    let filter = {};

    if (req.user.role === "seller") {
      const products = await Product.find({
        seller: req.user._id
      }).select("_id");

      filter["items.product"] = {
        $in: products.map(product => product._id)
      };
    }

    const orders = await Order.find(filter)
      .populate("customer", "name email")
      .sort({ createdAt: -1 });

    res.json(orders);
  } catch (error) {
    next(error);
  }
}

export async function updateOrderStatus(req, res, next) {
  try {
    const allowedStatuses = [
      "Processing",
      "Shipped",
      "Delivered",
      "Cancelled"
    ];

    if (!allowedStatuses.includes(req.body.status)) {
      return res.status(400).json({
        message: "Invalid order status"
      });
    }

    const order = await Order.findById(req.params.id);

    if (!order) {
      return res.status(404).json({
        message: "Order not found"
      });
    }

    order.status = req.body.status;
    await order.save();

    res.json(order);
  } catch (error) {
    next(error);
  }
}
