
const Cart = require("../models/Cart");

const getCart = async (req, res) => {
    try {
        const userId = req.user.id;

        const cart = await Cart.findOne({ user: userId });

        if (!cart) {
            return res.status(200).json({
                success: true,
                items: []
            });
        }

        const items = cart.items.map((item) => ({
            id: String(item.productId),
            name: item.productName,
            image: item.productImage,
            price: item.price,
            quantity: item.quantity,
            gstRate: item.gstRate,
            isSellerProduct: item.isSellerProduct,
            bidId: String(item.bidId)
        }));

        return res.status(200).json({
            success: true,
            items
        });

    } catch (error) {
        console.error("Get Cart Error:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to fetch cart."
        });
    }
};

module.exports = { getCart };
