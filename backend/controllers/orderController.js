const Order = require("../models/Order");

const getMyOrders = async (req, res) => {
  try {
    const userId = req.user?.id;

    console.log("Authenticated user:", userId);
    console.log("Order collection", Order.collection.name)

    const orders = await Order.find({
      user: userId,
    }).sort({ createdAt: -1 })
      .lean();

    console.log(orders.length);

    console.log(orders) 
    return res.status(200).json({
      success: true,
      orders,
    });

    } catch (error) { 
      console.error("GET MY ORDERS ERROR:", error)  
      res.status(500).json({
        success: false,
        message: "Unable to fetch orders.",
    });
  }
};

module.exports = { getMyOrders };
