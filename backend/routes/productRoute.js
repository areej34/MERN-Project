const express = require("express");
const {
  insertProduct,
  updateProduct,
  deleteProduct,
  getProduct,
  getAllProducts
} = require("../controllers/productController");

const { protect, admin } = require("../middleware/authMiddleware");

const router = express.Router();

router.get("/", getAllProducts);
router.get("/:id", getProduct);

// Admin-only
router.post("/", protect, admin, insertProduct);
router.put("/:id", protect, admin, updateProduct);
router.delete("/:id", protect, admin, deleteProduct);

module.exports = router;
