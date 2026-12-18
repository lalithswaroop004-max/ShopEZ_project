
import mongoose from "mongoose";

const stockLogSchema = new mongoose.Schema({
  product: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Product",
    required: true
  },
  changedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User"
  },
  change: { type: Number, required: true },
  reason: String
}, { timestamps: true });

export default mongoose.model("StockLog", stockLogSchema);
