const mongoose = require('mongoose');
const startAvailabilityWatcher = require('../services/availabilityWatcher');
const bidWatcher = require('../services/bidwatcher');

const connectDB = async() => {
    try {
        const conn = await mongoose.connect(process.env.MONGO_URI);
        
        console.log(`MongoDB Connected successfully: ${conn.connection.host}`);

        startAvailabilityWatcher();
        bidWatcher();

        mongoose.connection.on("disconnected", () => {
            console.log("MongoDB disconnected!");
        });

        mongoose.connection.on("reconnected", () => {
            console.log("MongoDB reconnected!");
        });

        mongoose.connection.on("error", (error) => {
            console.log("MongoDB connection error:", error);
        });

        console.log("Database Name:", mongoose.connection.name);
        console.log("Host:", mongoose.connection.host);
    }
    catch (error) {
        console.log("mongoDB connection failed");
        console.error(`Error: ${error.message}`);
        process.exit(1);
    }
};

module.exports = connectDB;
