const express = require("express");
const {Cashfree}= require("cashfree-pg");
const router = express.Router();
const Order = require("../models/Order");
const transporter  = require("../controllers/nodemailer");
const Cart = require("../models/Cart");

const cashfree = new Cashfree(
    Cashfree.SANDBOX,
    process.env.CASHFREE_CLIENT_ID,
    process.env.CASHFREE_CLIENT_SECRET
);


router.post("/create", async (req, res) => {
    try {
        const { orderNumber } = req.body;

        if (!orderNumber) {
            return res.status(400).json({
                message: "Order number is required",
            });
        }
        const order = await Order.findOne({ orderNumber });

        if (!order) {
            return res.status(404).json({
                message: "Order not found",
            });
        }

        if (order.paymentStatus !== "Pending") {
            return res.status(400).json({
                message: "This order is not available for payment",
            });
        }     

        const orderAmount = Number(order.totalAmount);

        if (!Number.isFinite(orderAmount) || orderAmount <= 0) {
            return res.status(400).json({
                message: "Invalid order amount",
            });
        }

        const customer = order.customer;

        const customerName =
            `${customer.firstName} ${customer.lastName}`.trim();

        const request = {
            order_id: orderNumber,
            order_amount: orderAmount,
            order_currency: "INR",

            customer_details: {
                customer_id: String(order.user),
                customer_name: customerName,
                customer_email: customer.email,
                customer_phone: customer.phone,
            },

            order_meta: {
                return_url:
                    "http://localhost:5173/payment-success?order_id={order_id}",
            },
        };

        const response = await cashfree.PGCreateOrder(request);
        console.log(
            "Cashfree order created:",
            response.data
        );

        order.cashfreeOrderId = response.data.order_id;
        await order.save();

        return res.status(200).json({
            message: "Cashfree payment order created successfully",

            paymentSessionId:
                response.data.payment_session_id,

            cashfreeOrderId:
                response.data.order_id,

            orderAmount: orderAmount,
        });

    } catch (error) {
        console.error(
            "Cashfree payment creation failed:",
            error.response?.data || error.message
        );
        return res.status(500).json({
            message: "Cashfree payment creation failed",
            error: error.response?.data || error.message,
        });
    }
});


router.get("/verify/:orderId", async (req, res) => {
    try {
        const { orderId } = req.params;
        const response = await cashfree.PGFetchOrder(orderId);
        console.log("Cashfree order status:", response.data);
        const orderStatus = response.data.order_status;

        if (orderStatus === "PAID") {

            const order = await Order.findOneAndUpdate(
                { orderNumber: orderId },
                {
                    paymentStatus: "Paid",
                    orderStatus: "Processing",
                },
                {
                    returnDocument: "after",
                }
            );

            if (!order) {
                return res.status(404).json({
                    success: false,
                    message: "Order not found",
                });
            }

            // Get purchased bid IDs
            const purchasedBidIds = order.products
                .filter(product => product.bidId)
                .map(product => product.bidId);

            // Remove only purchased bid products
            if (purchasedBidIds.length > 0) {
                await Cart.updateOne(
                    { user: order.user },
                    {
                        $pull: {
                            items: {
                                bidId: { $in: purchasedBidIds }
                            }
                        }
                    }
                );
            }


        const customerEmail = order.customer?.email?.trim();

        console.log("Payment verification email check:", {
            customerEmail,
            senderEmail: process.env.SENDER_EMAIL,
            transporterAvailable: typeof transporter?.sendMail === "function",
        });

        if (customerEmail) {
            try {
                const mailoption = {
                    from: process.env.SENDER_EMAIL,
                    to: customerEmail,
                    subject: "RefurbBharat - Payment Confirmation",
                    text: `Thank you for shopping with RefurbBharat!

                    Your payment has been successfully received.

                    Order ID: ${order.orderNumber}
                    Order Status: Processing
                    Total Amount: ₹${order.totalAmount}

                    We will process your order shortly.

                    Thank you,
                    RefurbBharat Team`,
                };

                const emailResult = await transporter.sendMail(mailoption);

                console.log("Payment confirmation email sent:", {
                    to: customerEmail,
                    messageId: emailResult.messageId,
                    response: emailResult.response,
                });

            } catch (emailError) {
                console.error("Payment confirmation email failed:", emailError);
            }
        } else {
            console.error("Customer email missing in order:", order.orderNumber);
        }


            return res.status(200).json({
                success: true,
                paymentStatus: "Paid",
                orderStatus: "Processing",
                order,
            });
        }
        return res.status(200).json({
        success: false,
        paymentStatus: orderStatus,
        orderStatus,
        });
    } 
    catch (error) {
        console.error(
        "Payment verification failed:",
        error.response?.data || error.message
        );

        res.status(500).json({
        success: false,
        message: "Payment verification failed",
        error: error.response?.data || error.message,
        });
    }
});

module.exports =router;
