
const mongoose = require("mongoose");

const availabilityRequestSchema = new mongoose.Schema(
  {
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true,
    },
    
    customerName: {
        type: String,
        required: true,
    },

    customerEmail: {
        type: String,
        required: true,
    },

    customerPhone: {
        type: String,
        required: true,
    },
    
    productId: {
        type: String,
        required: true,
    },

    productName: {
        type: String,
        required: true,
    },

    productPrice: {
        type: Number,
        required: true,
    },

    status: {
        type: String,
        enum: [
            "pending",
            "available",
            "unavailable",
            "payment_sent",
            "paid",
            "completed",
        ],
        default: "pending",
    },

    condition: {
        type:String,
        required: true,
    },

    quantity : {
        type: Number,
        required: true,
    },
    gstRate:{
        type: Number,
        required: true,
        default:18
    },
    emailSent: {
        type: Boolean,
        default: false,
    },
    },
    { timestamps: true }
);

module.exports = mongoose.model(
  "AvailabilityRequest",
  availabilityRequestSchema
);
