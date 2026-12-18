
const mongoose = require("mongoose");

const bidSchema = new mongoose.Schema(
    {
        productId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "SellInquiry",
            required: true
        },


        productName: {
            type: String,
            required: true
        },

        productImage: {
            type: String,
            default: ""
        },

        buyer: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            default: null
        },

        buyerName: {
            type: String,
            required: true
        },

        buyerEmail: {
            type: String,
            required: true,
            lowercase: true,
            trim: true
        },

        buyerPhone: {
            type: String,
            default: ""
        },

        buyerState: {
            type: String,
            required: true,
            trim: true
        },
        
        sellerName: {
            type: String,
            required: true
        },

        sellerEmail: {
            type: String,
            required: true,
            lowercase: true,
            trim: true
        },
        
        bidPrice: {
            type: Number,
            required: true,
            min: 1
        },

        quantity: {
            type: Number,
            default: 1,
            min: 1
        },

        gstRate: {
            type: Number,
            required: true,
            min: 0
        },

        // Bid lifecycle
        status: {
            type: String,
            enum: ["pending", "accepted", "rejected", "expired"],
            default: "pending"
        },

        sellerRespondedAt: {
            type: Date,
            default: null
        },

        // Hashed, one-time seller response token
        sellerResponseTokenHash: {
            type: String,
            required: true,
            select: false
        },

        sellerResponseTokenExpiresAt: {
            type: Date,
            required: true
        },

        // Commission and seller payout (excluding GST)
        commissionRate: {
            type: Number,
            default: 15
        },

        commissionAmount: {
            type: Number,
            default: 0
        },

        sellerAmount: {
            type: Number,
            default: 0
        },

        // Cashfree payment details
        paymentLinkId: {
            type: String,
            default: null
        },

        paymentLinkUrl: {
            type: String,
            default: null
        },

        paymentStatus: {
            type: String,
            enum: ["not_created", "pending", "paid", "failed"],
            default: "not_created"
        },

        paidAt: {
            type: Date,
            default: null
        }
    },
    {
        timestamps: true
    }
);

bidSchema.index(
    { productId: 1, buyer: 1 },
    { unique: true }
);

module.exports = mongoose.model("Bid", bidSchema);
