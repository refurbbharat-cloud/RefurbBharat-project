
const mongoose = require("mongoose");

const cartItemSchema = new mongoose.Schema({
    productId: {
        type: mongoose.Schema.Types.ObjectId,
        required: true,
        ref: "SellInquiry"
    },

    productName: {
        type: String,
        required: true
    },

    productImage: {
        type: String,
        default: ""
    },

    price: {
        type: Number,
        required: true,
        min: 0
    },

    quantity: {
        type: Number,
        required: true,
        min: 1
    },

    gstRate: {
        type: Number,
        required: true,
        min: 0
    },

    isSellerProduct: {
        type: Boolean,
        default: true
    },

    bidId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Bid",
        required: true
    }
});

const cartSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true,
        unique: true
    },

    items: [cartItemSchema]
}, {
    timestamps: true
});

module.exports = mongoose.model("Cart", cartSchema);
