
import Product from "../models/Product.js";
import Order from "../models/Order.js";
import User from "../models/User.js";

export async function getSummary(req, res, next) {
  try {
    const [products, orders, customers, sales] =
      await Promise.all([
        Product.countDocuments({ isActive: true }),
        Order.countDocuments(),
        User.countDocuments({ role: "customer" }),
        Order.aggregate([
          {
            $match: {
              status: { $ne: "Cancelled" }
            }
          },
          {
            $group: {
              _id: null,
              total: { $sum: "$totalAmount" }
            }
          }
        ])
      ]);

    res.json({
      products,
      orders,
      customers,
      revenue: sales[0]?.total || 0
    });
  } catch (error) {
    next(error);
  }
}
