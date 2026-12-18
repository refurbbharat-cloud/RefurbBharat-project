const AvailabilityRequest = require("../models/AvailabilityRequest");
// const SellRequest = require("../models/sellInquiry");
const sellInquiry = require("../models/sellInquiry");
const sendAvailability = require("./availabilityEmail");
const sendSellRequestEmail = require("./sellRequestEmail");

const startAvailabilityWatcher = () => {
    const changeStream = AvailabilityRequest.watch();
    const sellChangeStream = sellInquiry.watch();

    console.log("Sell Request Change Stream activated");    
    console.log("Availability Change Stream activated");

    changeStream.on("change", async (change) => {
        try {
        console.log("Database event:", change.operationType);

        if (change.operationType !== "update") {
            return;
        }

        const updatedFields =
            change.updateDescription?.updatedFields;

        if (!updatedFields) {
            console.log("No updated fields found");
            return;
        }

        // Check whether status was updated
        if (!Object.prototype.hasOwnProperty.call(updatedFields, "status")) {
            return;
        }

        const newStatus = updatedFields.status;

        console.log("Availability status changed!");
        console.log("Request ID:", change.documentKey._id);
        console.log("New status:", newStatus);

        // Fetch updated request
        const request = await AvailabilityRequest.findById(
            change.documentKey._id
        );

        if (!request) {
            console.log("Request not found");
            return;
        }

        console.log(request)
        console.log("Customer:", request.customerEmail);
        console.log("Product:", request.productName);

        if (
        request.status === "available" ||
        request.status === "unavailable"
        ) {
        if (!request.emailSent) {
            await sendAvailability(request);

            await AvailabilityRequest.findByIdAndUpdate(
            request._id,
            { emailSent: true }
            );

            console.log("Availability email sent successfully!");
        } else {
            console.log("Email already sent for this request.");
        }
        }

        } catch (error) {
        console.error("Change Stream error:", error);
        }
    });

    changeStream.on("error", (error) => {
        console.error("Watcher connection error:", error);
    });

    sellChangeStream.on("change", async (change) => {
        try {
            console.log("sell request Database event : ",change.operationType);
            
            if(change.operationType !== "update") {
                return;
            }

            const updateFields = change.updateDescription?.updatedFields;

            if(!updateFields || !Object.prototype.hasOwnProperty.call(updateFields, "status")) {
                console.log("No updated fields found");
                return;
            }

            const request = await sellInquiry.findById(change.documentKey._id);

            if(!request) {
                console.log("Request not found ")
                return;
            }
            
            if (request.status === "approved" || request.status === "rejected") {
                if (!request.emailSent) {
                    await sendSellRequestEmail(request);

                    await sellInquiry.findByIdAndUpdate(
                        request._id,
                        { emailSent: true }
                    );

                    console.log("Sell request email sent successfully!");
                } else {
                    console.log("Email already sent for this request.");
                }
            }   

        } catch (error) {
            console.error("Change Stream error:", error);
        }   
    });

    sellChangeStream.on("error", (error) => {       
        console.error("Watcher connection error:", error);
    });
    };


    


module.exports = startAvailabilityWatcher;