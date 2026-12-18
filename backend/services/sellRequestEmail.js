const transporter = require("../controllers/nodemailer");

const sendSellRequestEmail = async (request) => {

    let subject;
    let message;

    if (request.status === "approved") {
        subject = "Your Sell Request Has Been Accepted!";

        message = `
            Dear ${request.name},

            Good news! Your device has been accepted by RefurbBharat.

            Product: ${request.brand} ${request.model}
            Your Expected Price: ₹${request.expectedPrice}
            Our Final Offer: ₹${request.finalOfferPrice}

            Our team will contact you regarding the next steps.

            Regards,
            RefurbBharat Team
            `;
        } 
        else if (request.status === "rejected") {
            subject = "Update on Your Sell Request";

            message = `
                Dear ${request.name},

                Thank you for submitting your device to RefurbBharat.

                Unfortunately, we are unable to accept your device at this time.

                Product: ${request.brand} ${request.model}

                Regards,
                RefurbBharat Team
                `;
                    }

        await transporter.sendMail({
            from: "RefurbBharat " + `<${process.env.SENDER_EMAIL}>`,
            to: request.email,
            subject,
            text: message,
        });
    };

module.exports = sendSellRequestEmail;