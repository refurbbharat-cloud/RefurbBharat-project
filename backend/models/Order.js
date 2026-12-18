
const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema(
  {
    orderNumber: {
      type: String,
      required: true,
      unique: true,
    },

    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    customer: {
      email: { type: String, required: true },
      firstName: { type: String, required: true },
      lastName: { type: String, required: true },
      phone: { type: String, required: true },
      address: { type: String, required: true },
      city: { type: String, required: true },
      state: { type: String, required: true },
      pinCode: { type: String, required: true },
    },

    products: [
      {
        productId: {
          type: String,
          required: true,
        },

        bidId: {
          type: String,
          default: null,
        },
        
        name: {
          type: String,
          required: true,
        },

        price: {
          type: Number,
          required: true,
        },

        quantity: {
          type: Number,
          required: true,
          min: 1,
        },

        gstRate: {
          type: Number,
          required: true,
          default: 0,
        },

        gstAmount: {
          type: Number,
          required: true,
          default: 0,
        },

        taxableAmount: {
          type: Number,
          required: true,
          default: 0,
        },
      },
    ],


    subtotal: {
      type: Number,
      required: true,
      default: 0,
    },

    totalGST: {
      type: Number,
      required: true,
      default: 0,
    },

    gstType: {
      type: String,
      enum: ["CGST_SGST", "IGST", "NONE"],
      default: "NONE",
    },

    cgstAmount: {
      type: Number,
      default: 0,
    },

    sgstAmount: {
      type: Number,
      default: 0,
    },

    igstAmount: {
      type: Number,
      default: 0,
    },

    totalAmount: {
      type: Number,
      required: true,
    },

    // Invoice information
    invoiceNumber: {
      type: String,
      unique: true,
      sparse: true,
    },

    invoiceDate: {
      type: Date,
    },

    invoiceUrl: {
      type: String,
    },

    invoiceStatus: {
      type: String,
      enum: ["Not Generated", "Generated", "Sent"],
      default: "Not Generated",
    },

    paymentMethod: {
      type: String,
      required: true,
    },

    cashfreePaymentId: {
      type: String,
    },

    paymentStatus: {
      type: String,
      enum: ["Pending", "Paid", "Failed"],
      default: "Pending",
    },

    orderStatus: {
      type: String,
      enum: ["Pending", "Processing", "Shipped", "Delivered", "Cancelled"],
      default: "Pending",
    },
    sellerType: {
        type: String,
        enum: ["refurbBharat", "thirdParty"],
        default: "refurbBharat",
    },

    commissionRate: {
        type: Number,
        default: 15,
    },

    commissionAmount: {
        type: Number,
        default: 0,
    },

    sellerAmount: {
        type: Number,
        default: 0,
    },
  },
  {
    timestamps: true,
  }
);

const Order = mongoose.model("Order", orderSchema);

module.exports = Order;
