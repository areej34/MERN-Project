const Order = require("../models/Order");
const Cart = require("../models/Cart");
const Product = require("../models/Product");

// @desc    Place order (checkout)
// @route   POST /api/checkout
// @access  Private
exports.checkout = async (req, res) => {
  try {
    const cart = await Cart.findOne({ user: req.user._id }).populate("items.product");
    if (!cart || cart.items.length === 0) return res.status(400).json({ message: "Cart is empty" });

    // Create order items array
    const orderItems = cart.items.map(item => ({
      product: item.product._id,
      name: item.product.name,
      quantity: item.quantity,
      price: item.product.price,
      image: item.product.images[0]?.url || ""
    }));

    // Calculate prices
    const itemsPrice = cart.items.reduce((sum, item) => sum + item.price, 0);
    const taxPrice = itemsPrice * 0.05; // example 5% tax
    const shippingPrice = itemsPrice > 100 ? 0 : 10; // free shipping if >100
    const totalPrice = itemsPrice + taxPrice + shippingPrice;

    // Deduct stock
    for (const item of cart.items) {
      const product = await Product.findById(item.product._id);
      if (product.stock < item.quantity) {
        return res.status(400).json({ message: `Not enough stock for ${product.name}` });
      }
      product.stock -= item.quantity;
      product.sold += item.quantity;
      await product.save();
    }

    // Create order
    const order = await Order.create({
      user: req.user._id,
      items: orderItems,
      shippingAddress: req.body.shippingAddress, // expect from client
      paymentMethod: req.body.paymentMethod || "Cash on Delivery",
      itemsPrice,
      taxPrice,
      shippingPrice,
      totalPrice,
      status: "Pending"
    });

    // Clear user cart
    cart.items = [];
    cart.totalPrice = 0;
    await cart.save();

    res.status(201).json(order);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Dummy payment simulation
// @route   POST /api/pay
// @access  Private
exports.payOrder = async (req, res) => {
  try {
    const { orderId } = req.body;
    const order = await Order.findById(orderId);
    if (!order) return res.status(404).json({ message: "Order not found" });

    order.isPaid = true;
    order.paidAt = Date.now();
    order.paymentResult = {
      id: "dummy_txn_" + Date.now(),
      status: "Completed",
      update_time: new Date().toISOString(),
      email_address: req.user.email
    };

    await order.save();

    res.status(200).json({ message: "Payment successful", order });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
