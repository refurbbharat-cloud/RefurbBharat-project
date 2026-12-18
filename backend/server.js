const dns = require("dns");

dns.setServers(["8.8.8.8", "8.8.4.4"]);

const express = require("express");
const cors = require('cors');
require('dotenv').config();


const connectDB = require("./config/db");

const authroutes = require("./routes/authRoutes");
const orderRoutes = require("./routes/orderRoutes");
const paymentRoutes = require("./routes/paymentRoutes");
const availabilityRoutes = require("./routes/availabilityRoutes")
const sellRoutes = require("./routes/sellRoutes");
const bidRoutes = require("./routes/bidRoutes")
const cartRoutes = require("./routes/cartRoutes")

const PORT = process.env.PORT || 5000;


const app = express();  

connectDB();

app.use(cors());
app.use(express.json());



app.use("/api/auth",authroutes);  //register, login, forgotPassword, resetPassword
app.use("/api/orders", orderRoutes); // 
app.use("/api/payment", paymentRoutes);
app.use("/api/availability", availabilityRoutes);
app.use("/api/sell", sellRoutes);
app.use("/api/bids", bidRoutes);
app.use("/api/cart", cartRoutes);


app.get("/", (req, res) => {
    res.json({
        "message": "refurbai backend server is running" 
    });
});


app.listen(PORT, () => {
    console.log(`Refurbai Server is running on port ${PORT}`);
});