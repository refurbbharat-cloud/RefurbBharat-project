const express = require("express");
const router = express.Router();
const { sellProduct, getApprovedProducts, getApprovedProductById,buySellerProduct } = require("../controllers/sellController");
const protect = require("../middleware/authMiddleware");
const upload = require("../middleware/upload");
const { createBid } = require("../controllers/bidController");
// const buySellerProduct = require("../controllers/sellController");


router.post(
    "/",
    protect,
    upload.array("productImages", 10),
    sellProduct
);

router.get("/approved", getApprovedProducts);

router.get("/approved/:id/buy", buySellerProduct);

router.get("/approved/:id", getApprovedProductById);

// router.get("/bid", protect, createBid);

module.exports = router;