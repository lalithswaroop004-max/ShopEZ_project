
import mongoose from "mongoose";

const productSchema = new mongoose.Schema({
  name: { type: String, required: true },
  description: String,
  price: { type: Number, required: true, min: 0 },
  image: String,
  category: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Category"
  },
  stock: { type: Number, default: 0, min: 0 },
  seller: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User"
  },
  isActive: { type: Boolean, default: true }
}, { timestamps: true });

export default mongoose.model("Product", productSchema);
