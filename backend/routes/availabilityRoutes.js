
const express = require("express");
const router = express.Router();

const AvailabilityRequest = require("../models/AvailabilityRequest");
const User = require("../models/User");
const protect = require("../middleware/authMiddleware");

router.post("/", protect, async (req, res) => {
  console.log("1. Availability route reached");
  console.log("2. Authenticated user:", req.user || req.User);
  console.log("3. Request body:", req.body);

  try {
    // Get the logged-in user from the database
    const user = await User.findById(req.user.id);

    if (!user) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    // Get product details from the frontend
    const {
      productId,
      productName,
      productPrice,
      condition,
      quantity,
      gstRate,
    } = req.body;

    // Validate product details
    if (
      !productId ||
      !productName ||
      productPrice == null ||
      !Number.isFinite(Number(productPrice)) ||
      Number(productPrice) <= 0
    ) {
      return res.status(400).json({
        message: "Valid product details are required",
      });
    }

    // Create availability request
    const request = await AvailabilityRequest.create({
      user: user._id,
      customerName: user.name,
      customerEmail: user.email,
      customerPhone: user.phone,
      productId,
      productName,
      productPrice: Number(productPrice),
      status: "pending",
      condition: condition,
      quantity: quantity,
      gstRate: gstRate,
    });
    
    // console.log("Saved GST Rate:", request.gstRate);
    // console.log("Saved Availability Request:", request);
    return res.status(201).json({
      success: true,
      // message: "Availability request submitted successfully",
      // request,
    });
  } catch (error) {
    console.error("Availability request error:", error);

    return res.status(500).json({
      message: "Failed to submit availability request",
    });
  }
});

router.get("/:id", protect, async (req, res) => {
  try {
    const request = await AvailabilityRequest.findOne(
      {
        _id: req.params.id,
        user: req.user.id,
        status: "available",
      });

    if (!request) {
      return res.status(404).json({
        success: false,
        message: "Availability request not found or not available",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Request found",
      request
    });

  } catch (error) {
    console.error("Error fetching availability request:", error);
    return res.status(500).json({
      success: false,
      message: "Failed to fetch availability request"
    });
  }
});

module.exports = router;
