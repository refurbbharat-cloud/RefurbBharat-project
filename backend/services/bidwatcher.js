const Bid = require("../models/Bid");
const Cart = require("../models/Cart");
const sendEmail = require("../utils/sendEmail");

const watchBid = () => {

    const changeStream = Bid.watch([
        {
            $match: {
                operationType: "update"
            }
        }
    ]);

    console.log("Bid Change Stream activated");

    changeStream.on("change", async (change) => {

        try {

            const updatedFields = change.updateDescription?.updatedFields;

            if (
                !updatedFields ||
                !Object.prototype.hasOwnProperty.call(updatedFields, "status")
            ) {
                return;
            }

            const newStatus = updatedFields.status;
            const bidId = change.documentKey._id;

            console.log("Bid status changed:", newStatus);
            console.log("Bid ID:", bidId);

            const bid = await Bid.findById(bidId);

            if (!bid) {
                console.log("Bid not found.");
                return;
            }

            // REJECTED BID
            if (newStatus === "rejected") {

                await sendEmail({
                    to: bid.buyerEmail,
                    subject: `Bid Update - ${bid.productName}`,
                    html: `
                        <h2>Bid Update</h2>

                        <p>Hello ${bid.buyerName},</p>

                        <p>Thank you for your interest in
                        <b>${bid.productName}</b>.</p>

                        <p>Unfortunately, your bid of
                        ₹${bid.bidPrice} has not been accepted.</p>

                        <p>We appreciate your interest in RefurbBharat.</p>
                    `
                });

                console.log("Rejection email sent:", bid.buyerEmail);
                return;
            }

            // ACCEPTED BID
            if (newStatus === "accepted") {

                if (!bid.buyer) {
                    throw new Error("Buyer ID is missing from bid.");
                }

                if (bid.paymentLinkUrl || bid.paymentStatus === "paid") {
                    console.log("This bid has already been processed for payment.");
                    return;
                }

                // Check whether this bid is already in the cart
                const existingCart = await Cart.findOne({
                    user: bid.buyer,
                    "items.bidId": bid._id
                });

                if (existingCart) {
                    console.log("Accepted bid already exists in cart.");
                    return;
                }

                const cart = await Cart.findOneAndUpdate(
                    { user: bid.buyer },
                    {
                        $push: {
                            items: {
                                productId: bid.productId,
                                productName: bid.productName,
                                productImage: bid.productImage || "",
                                price: bid.bidPrice,
                                quantity: bid.quantity,
                                gstRate: bid.gstRate,
                                isSellerProduct: true,
                                bidId: bid._id
                            }
                        }
                    },
                    {
                        upsert: true,
                        returnDocument: "after"
                    }
                );

                console.log("Product added to customer cart!");
                console.log("Customer ID:", bid.buyer);
                console.log("Cart ID:", cart._id);

                await sendEmail({
                    to: bid.buyerEmail,
                    subject: `Your Bid Has Been Accepted - ${bid.productName}`,
                    html: `
                        <h2>Your Bid Has Been Accepted!</h2>

                        <p>Hello ${bid.buyerName},</p>

                        <p>Congratulations! Your bid for
                        <b>${bid.productName}</b> has been accepted.</p>

                        <p>Accepted Price: ₹${bid.bidPrice}</p>
                        <p>Quantity: ${bid.quantity}</p>

                        <p>We have automatically added this product
                        to your RefurbBharat cart.</p>

                        <p>Please log in to your account and visit
                        your cart to complete your purchase.</p>

                        <p>Thank you for choosing RefurbBharat!</p>
                    `
                });

                console.log("Acceptance email sent:", bid.buyerEmail);
            }

        } catch (error) {

            console.error("Error processing bid change:", error);

        }

    });

    changeStream.on("error", (error) => {
        console.error("Bid Change Stream Error:", error);
    });

    return changeStream;
};

module.exports = watchBid;
