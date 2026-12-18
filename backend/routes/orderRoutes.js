const express = require('express');
const Order = require('../models/Order');
const Counter = require('../models/Counter');
const { getMyOrders } = require('../controllers/orderController');
const protect = require('../middleware/authMiddleware.js')
const calculateGST = require('../utils/gstCalculator.js')
const router = express.Router();
const SellRequest = require("../models/sellInquiry");
const Bid = require("../models/Bid");



router.post('/', protect, async (req, res) => {
    try {
        const {
            customer,
            products,
            paymentMethod,
        } = req.body;

        console.log("PRODUCTS RECEIVED FROM FRONTEND:", products);

        if (!customer || !Array.isArray(products) || products.length === 0) {
            return res.status(400).json({
                message: "Customer and products are required."
            });
        }

        const counter = await Counter.findOneAndUpdate(
            { _id: "order" },
            { $inc: { seq: 1 } },
            {
                returnDocument: "after",
                upsert: true,
            }
        );

        const commissionRate = 15;

        let commissionAmount = 0;
        let sellerAmount = 0;
        let hasThirdPartyProduct = false;

        const verifiedProducts = [];

        for (const item of products) {

            console.log("PRODUCT BID ID:", item.bidId);

            if (item.isSellerProduct === true) {

                hasThirdPartyProduct = true;

                const sellerProduct = await SellRequest.findOne({
                    _id: item.productId,
                    status: "approved"
                });

                if (!sellerProduct) {
                    return res.status(404).json({
                        message: `Seller product ${item.productId} is unavailable.`
                    });
                }

                let sellingPrice;
                let quantity;
                let gstRate;
                let bidId = null;

                // Accepted bid product
                if (item.bidId) {

                    const acceptedBid = await Bid.findOne({
                        _id: item.bidId,
                        buyer: req.user.id,
                        productId: item.productId,
                        status: "accepted"
                    });

                    if (!acceptedBid) {
                        return res.status(400).json({
                            message: "This bid is not valid or has not been accepted."
                        });
                    }

                    sellingPrice = Number(acceptedBid.bidPrice);
                    quantity = Number(acceptedBid.quantity);
                    gstRate = Number(acceptedBid.gstRate);
                    bidId = acceptedBid._id;

                } else {

                    // Normal seller product
                    sellingPrice = Number(
                        sellerProduct.finalPrice ?? sellerProduct.expectedPrice
                    );

                    quantity = Number(item.quantity);
                    gstRate = Number(sellerProduct.gstRate);
                }

                if (
                    !Number.isFinite(sellingPrice) ||
                    sellingPrice <= 0 ||
                    !Number.isFinite(gstRate) ||
                    gstRate < 0 ||
                    !Number.isInteger(quantity) ||
                    quantity < 1
                ) {
                    return res.status(400).json({
                        message: "Invalid seller product details."
                    });
                }

                const itemCommission = Number(
                    (sellingPrice * quantity * commissionRate / 100).toFixed(2)
                );

                const itemSellerAmount = Number(
                    (sellingPrice * quantity - itemCommission).toFixed(2)
                );

                commissionAmount += itemCommission;
                sellerAmount += itemSellerAmount;

                verifiedProducts.push({
                    ...item,
                    bidId,
                    name: `${sellerProduct.brand} ${sellerProduct.model}`,
                    price: sellingPrice,
                    quantity,
                    gstRate,
                    isSellerProduct: true
                });

            } else {
                verifiedProducts.push(item);
            }
        }

        commissionAmount = Number(commissionAmount.toFixed(2));
        sellerAmount = Number(sellerAmount.toFixed(2));

        const gstDetails = calculateGST(
            verifiedProducts,
            customer.state
        );

        const year = new Date().getFullYear();

        const orderNumber = `REF-${year}-${String(counter.seq).padStart(6, "0")}`;

        console.log("VERIFIED PRODUCTS:", verifiedProducts);
        console.log("GST PRODUCTS:", gstDetails.products);  

        const order = await Order.create({
            orderNumber,
            user: req.user.id,
            customer,

            products: gstDetails.products.map((product, index) => ({
                ...product,
                bidId: verifiedProducts[index]?.bidId || null
            })),

            subtotal: gstDetails.subtotal,
            totalGST: gstDetails.totalGST,

            gstType: gstDetails.gstType,
            cgstAmount: gstDetails.cgstAmount,
            sgstAmount: gstDetails.sgstAmount,
            igstAmount: gstDetails.igstAmount,

            totalAmount: gstDetails.totalAmount,

            paymentMethod,
            paymentStatus: "Pending",
            orderStatus: "Pending",

            sellerType: hasThirdPartyProduct
                ? "thirdParty"
                : "refurbBharat",

            commissionRate: hasThirdPartyProduct
                ? commissionRate
                : 0,

            commissionAmount,
            sellerAmount
        });

        return res.status(201).json({
            message: "Order created successfully.",
            order: {
                orderNumber: order.orderNumber,
                totalAmount: order.totalAmount,
                paymentMethod: order.paymentMethod,
                paymentStatus: order.paymentStatus,
                orderStatus: order.orderStatus,
                commissionAmount: order.commissionAmount,
                sellerAmount: order.sellerAmount
            }
        });

    } catch (error) {
        console.error("Error creating order:", error);

        return res.status(500).json({
            message: "Failed to create order",
            error: error.message,
        });
    }
});


router.get("/track/:orderNumber", async(req,res) => {
    try {
        const {orderNumber} = req.params;

        const orderdata = await Order.findOne({orderNumber});

        const productDetails = orderdata.products
                    .map((product) => {
                        return `${product.name} × ${product.quantity} - ₹${product.price}`;
                    })
                    .join("\n");

        
        
        if(!orderdata) {
            return res.status(404).json({
                sucess:false,
                message:"Order not found"
            });
        }

        res.status(200).json({
            sucess:true,
            order:{
                orderNumber:orderdata.orderNumber,
                ordername:productDetails,
                orderAmount:orderdata.totalAmount,
                orderStatus:orderdata.orderStatus,
                paymentStatus:orderdata.paymentStatus
            }
        })
    }
    catch(error){
        console.log("track order error:",error)

        res.status.json({
            success:false,
            message:"server error"
        });
    }
});

router.get("/my-orders", protect , getMyOrders)

module.exports = router;