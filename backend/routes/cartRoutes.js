
const express = require("express");
const router = express.Router();

const { getCart } = require("../controllers/cartController");
const protect = require("../middleware/authMiddleware");

router.get("/", protect, getCart);

module.exports = router;
