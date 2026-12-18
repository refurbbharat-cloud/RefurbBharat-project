const Bid = require("../models/Bid");
// const transporter = require("../utils/sendEmail");
const sellRequest = require("../models/sellInquiry")
const crypto = require("crypto");
// const user = require("../models/User")
const User = require("../models/User");
const sellinquiries = require("../models/sellInquiry");
const sendEmail = require("../utils/sendEmail");

const createBid = async(req,res) => {
    try {
        const {productId, bidPrice, quantity=1, buyerState} = req.body;

        if(!buyerState || typeof buyerState !== "string" || buyerState.trim() === "") {
            return res.status(400).json({
                success: false,
                message: "Buyer state is required and must be a non-empty string."
            });
        }

        // console.log("Received bid request:", { productId, bidPrice, quantity });

        const revproduct = await sellinquiries.findById(productId);
        // console.log("Retrieved product:", revproduct);

        const order_email = revproduct?.email;
        // console.log("Seller email:", order_email);

        const user = req.user;
        // console.log("Current user:", user);
        
        if (!user || !user.id) {
            return res.status(401).json({
                success: false,
                message: "Please login to bid."
            });
        }

        const offerPrice = Number(bidPrice);
        const bidQuantity = Number(quantity);

        if(
            !productId||
            !Number.isFinite(offerPrice) ||
            offerPrice<=0||
            !Number.isInteger(bidQuantity) ||
            bidQuantity<1
        ) 
        {
            return res.status(400).json({
                success: false,
                message:"valid product, bid price and quantity is required"
            })
        }

        const product = await sellRequest.findOne({
            _id: productId,
            status:"approved"
        });

        if(!product) {
            return res.status(404).json({
                success:false,
                message:"Approve seller product not found"
            })
        }

        if (!product.email) {
            return res.status(400).json({
                success: false,
                message: "Seller email is not available."
            });
        }

        const responseToken = crypto.randomBytes(32).toString("hex");

        const tokenHash = crypto
            .createHash("sha256")
            .update(responseToken)
            .digest("hex");

        const tokenExpiry = new Date(
            Date.now() + 48 * 60 * 60 * 1000
        );

        const productName = `${product.brand} ${product.model}`;
            const sellingPrice = Number(
                product.finalPrice ?? product.expectedPrice
            );

            const gstRate = Number(product.gstRate);

            if (
                !Number.isFinite(sellingPrice) ||
                sellingPrice <= 0 ||
                !Number.isFinite(gstRate) ||
                gstRate < 0
            ) 
            {
                return res.status(400).json({
                    success: false,
                    message: "Product price or GST rate is invalid."
                });
            }

            const customer = await User.findById(user.id);

            // console.log(customer);
            

            if (!customer || !customer.email) {
                return res.status(404).json({
                    success: false,
                    message: "Buyer details not found"
                });
            }

            
            const bid = await Bid.create({
                productId: product._id,
                productName,
                productImage: product.images?.[0] || "",

                buyer: customer._id,
                buyerName: customer.name,
                buyerEmail: customer.email,
                buyerPhone: customer.phone || "",
                buyerState: buyerState,

                sellerName: product.name,
                sellerEmail: product.email,

                bidPrice: offerPrice,
                quantity: bidQuantity,
                gstRate,

                sellerResponseTokenHash: tokenHash,
                sellerResponseTokenExpiresAt: tokenExpiry
            });

            
            const frontendUrl = process.env.FRONTEND_URL;

            if (!frontendUrl) {
                throw new Error("Frontend_URL is missing in environment variables.");
            }

            const responseUrl =
                `${frontendUrl}/seller/bid-response?token=${responseToken}`;

            const adminEmail = process.env.SENDER_EMAIL;

            if (!adminEmail) {
                throw new Error("ADMIN_EMAIL is missing in environment variables.");
            }

            const adminMail = {
                from: process.env.EMAIL_USER,
                to: adminEmail,
                subject: `New Bid Received - ${productName}`,
                html: `
                    <h2>New Customer Bid</h2>
                    <p><b>Product:</b> ${productName}</p>
                    <p><b>Customer:</b> ${customer.name}</p>
                    <p><b>Customer Email:</b> ${customer.email}</p>
                    <p><b>Customer Phone:</b> ${customer.phone || "Not provided"}</p>
                    <p><b>Seller:</b> ${product.name}</p>
                    <p><b>Seller Email:</b> ${product.email}</p>
                    <p><b>Bid Price per Unit:</b> ₹${offerPrice}</p>
                    <p><b>Quantity:</b> ${bidQuantity}</p>
                    <p><b>Total Bid Value:</b> ₹${offerPrice * bidQuantity}</p>
                    <p><b>Status:</b> Pending Seller Response</p>
                `
            };

            const sellerMail = {
                from: process.env.EMAIL_USER,
                to: product.email,
                subject: `New Bid Received - ${productName}`,
                html: `
                    <h2>You Have Received a New Bid!</h2>
                    <p><b>Product:</b> ${productName}</p>
                    <p><b>Customer:</b> ${customer.name}</p>
                    <p><b>Customer Email:</b> ${customer.email}</p>
                    <p><b>Bid Price per Unit:</b> ₹${offerPrice}</p>
                    <p><b>Quantity:</b> ${bidQuantity}</p>
                    <p><b>Total Bid Value:</b> ₹${offerPrice * bidQuantity}</p>

                    <p>Please respond within 48 hours.</p>

                `
            };

            const emailResults = await Promise.allSettled([
                sendEmail(adminMail),
                sendEmail(sellerMail)
            ]);

            emailResults.forEach((result, index) => {
                if (result.status === "rejected") {
                    console.error(
                        `Bid notification email ${index + 1} failed:`,
                        result.reason
                    );
                }
            });

            return res.status(201).json({
                success: true,
                message: "Bid submitted successfully.",
                bid: {
                    id: bid._id,
                    productName: bid.productName,
                    bidPrice: bid.bidPrice,
                    quantity: bid.quantity,
                    status: bid.status
                },
                emailStatus: emailResults.map(result => result.status)
            });

        } catch (error) {
            console.error("Create Bid Error:", error);

            return res.status(500).json({
                success: false,
                message: error.message || "Failed to submit bid."
            });
        }
    };

    const checkExistingBid = async (req, res) => {
        try {
            const { productId } = req.params;
            const userId = req.user?.id;

            if (!userId) {
                return res.status(401).json({
                    success: false,
                    message: "Please login to check your bid."
                });
            }

            const existingBid = await Bid.findOne({
                productId: productId,
                buyer: userId
            });

            return res.status(200).json({
                success: true,
                hasBid: !!existingBid,
                message: existingBid
                    ? "You have already submitted a bid for this product."
                    : "You can submit a bid for this product."
            });

        } catch (error) {
            console.error("Check Existing Bid Error:", error);

            return res.status(500).json({
                success: false,
                message: "Unable to check existing bid."
            });
        }
    };

    module.exports = {
        createBid,
        checkExistingBid
    };

