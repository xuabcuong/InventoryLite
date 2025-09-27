import express from "express";
import Product from "../models/Product.js";

const router = express.Router();

// GET all products
router.get("/", async (req, res) => {
  const { page = 1, limit = 10, status } = req.query;
  const filter = status ? { inStock: status === "true" } : {};
  const products = await Product.find(filter)
    .skip((page - 1) * limit)
    .limit(Number(limit));
  const total = await Product.countDocuments(filter);
  res.json({ products, total });
});

// POST create product
router.post("/", async (req, res) => {
  const product = new Product(req.body);
  await product.save();
  res.json(product);
});

// PUT update product
router.put("/:id", async (req, res) => {
  const updated = await Product.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
  });
  res.json(updated);
});

// DELETE product
router.delete("/:id", async (req, res) => {
  await Product.findByIdAndDelete(req.params.id);
  res.json({ message: "Deleted" });
});
// GET statistics (pie chart data)
router.get("/stats", async (req, res) => {
  try {
    const totalInStock = await Product.countDocuments({ quantity: { $gt: 0 } });
    const totalOutOfStock = await Product.countDocuments({
      quantity: { $eq: 0 },
    });

    res.json([
      { name: "Còn hàng", value: totalInStock },
      { name: "Hết hàng", value: totalOutOfStock },
    ]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
