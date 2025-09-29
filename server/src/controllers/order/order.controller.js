const { orderModel } = require("../../models");
const stripe = require("stripe")(process.env.STRIPE_SECRET_KEY);

const { createPaymentIntent } = require("../../service/stripe.service");

const generateOrderNumber = () => {
  return "ORD" + Date.now() + Math.floor(Math.random() * 1000);
};

// ===== Create Order & Payment
exports.createOrder = async (req, res) => {
  try {
    const { products } = req.body;
    const userId = req.user._id;

    if (!products || products.length === 0)
      return res
        .status(400)
        .json({ success: false, message: "No products found" });

    const amount = products.reduce(
      (total, p) => total + p.price * (p.quantity || 1),
      0
    );

    const paymentIntent = await createPaymentIntent(amount, "INR");
    const orderNumber = generateOrderNumber();

    //==== Save Order
    const order = new orderModel({
      userId,
      orderNumber,
      products,
      amount,
      paymentIntentId: paymentIntent.id,
    });

    await order.save();

    res.status(201).json({
      success: true,
      message: "Order created",
      clientSecret: paymentIntent.client_secret,
      orderId: order._id,
      orderNumber: order.orderNumber,
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// ===== Get Orders by User (or all orders for Admin only)
exports.getOrders = async (req, res) => {
  try {
    let query = {};

    //=== If not Admin, only fetch orders for the logged-in user
    if (req.user.role !== "Admin") {
      query.userId = req.user._id;
    }

    const orders = await orderModel
      .find(query)
      .populate("products.productId", "name price")
      .populate("userId", "name email")
      .sort({ createdAt: -1 });

    if (!orders || orders.length === 0) {
      return res
        .status(200)
        .json({ success: true, data: [], message: "No orders found" });
    }

    const formattedOrders = orders.map((order) => ({
      _id: order._id,
      orderNumber: order.orderNumber,
      amount: order.amount,
      currency: order.currency,
      paymentStatus: order.paymentStatus,
      paymentIntentId: order.paymentIntentId,
      createdAt: order.createdAt,
      updatedAt: order.updatedAt,
      user: order.userId,
      products: order.products,
    }));

    res.status(200).json({ success: true, data: formattedOrders });
  } catch (err) {
    console.error("Get Orders Error:", err);
    res
      .status(500)
      .json({ success: false, message: "Server error: " + err.message });
  }
};

// ===== Get Single Order by ID
exports.getOrderById = async (req, res) => {
  try {
    const { orderId } = req.params;

    let query = { _id: orderId };

    if (req.user.role !== "Admin") {
      query.userId = req.user._id;
    }

    const order = await orderModel
      .findOne(query)
      .populate("products.productId", "name price")
      .populate("userId", "name email");

    if (!order) {
      return res
        .status(404)
        .json({ success: false, message: "Order not found" });
    }

    res.status(200).json({ success: true, data: order });
  } catch (err) {
    console.error("Get Single Order Error:", err);
    res
      .status(500)
      .json({ success: false, message: "Server error: " + err.message });
  }
};
