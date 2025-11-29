const express = require("express");
const { checkout, payOrder } = require("../controllers/orderController");
const { protect } = require("../middleware/authMiddleware");

const router = express.Router();

// Checkout route
router.post("/checkout", protect, checkout);

// Dummy pay route
router.post("/pay", protect, payOrder);

module.exports = router;
