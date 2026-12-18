const express = require("express");
const router = express.Router();
const { createBid } = require("../controllers/bidController");
const protect = require("../middleware/authMiddleware");
const { checkExistingBid } = require("../controllers/bidController");

router.post("/", protect, createBid);
router.get("/check/:productId", protect, checkExistingBid);

module.exports = router;
