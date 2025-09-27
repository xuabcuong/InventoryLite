import mongoose from "mongoose";

const productSchema = new mongoose.Schema({
  name: { type: String, required: true },
  quantity: { type: Number, default: 0 },
  inStock: { type: Boolean, default: true },
});

export default mongoose.model("Product", productSchema);
