
const transporter = require("../controllers/nodemailer");

const sendAvailability = async (req) => {
  const {
    customerName,
    customerEmail,
    productName,
    productPrice,
    status,
    quantity,
  } = req;

  let subject = "";
  let html = "";
  checkoutURl=`${process.env.Frontend_URL}/checkout?requestId=${req._id}`;
  console.log("Sending email to:", customerEmail);

  if (!customerEmail) {
    throw new Error("Customer email is missing");
  }

  if (status === "available") {
    subject = "Good News! Your Requested Product Is Available – RefurbBharat";

    html = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: auto; padding: 25px; color: #333;">

        <h2 style="color: #222;">Good News! 🎉</h2>

        <p>Hi ${customerName || "Customer"},</p>

        <p>
          Great news! The product you recently requested is now
          <strong style="color: green;">available at RefurbBharat.</strong>
        </p>

        <div style="background: #f5f5f5; padding: 20px; border-radius: 8px;">
          <h3>Your Requested Product</h3>
          <p><strong>Product:</strong> ${productName}</p>
          <p><strong>Price:</strong> ₹${productPrice}</p>
          <p><strong>Quantity:</strong> ${quantity}</p>
          <p><strong>Availability:</strong> Available</p>
        </div>

        <p>
          We're happy to help you get the product you've been looking for!
          Click below to continue with your purchase.
        </p>

        <p style="color: #555;">
          Applicable GST will be calculated separately at checkout
          based on your delivery address.
        </p>

        <div style="text-align: center; margin: 30px 0;">
          <a href= ${checkoutURl} target="_blank"
            style="background: #111; color: white; padding: 14px 28px;
                    text-decoration: none; border-radius: 6px;
                    font-weight: bold;">
            PROCEED TO CHECKOUT
          </a>
        </div>

        <p>Thank you for choosing RefurbBharat.</p>

        <p>
          Best Regards,<br/>
          <strong>Team RefurbBharat</strong><br/>
          <span style="color: #777;">
            Quality Refurbished Products. Smart Savings.
          </span>
        </p>

      </div>
    `;
  }

  else if (status === "unavailable") {
    subject = "Update on Your Product Availability Request – RefurbBharat";

    html = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: auto; padding: 25px; color: #333;">

        <h2>Product Availability Update</h2>

        <p>Hi ${customerName || "Customer"},</p>

        <p>Thank you for your interest in RefurbBharat.</p>

        <p>
          Unfortunately, your requested product is currently
          <strong style="color: #d9534f;">unavailable.</strong>
        </p>

        <div style="background: #f5f5f5; padding: 20px; border-radius: 8px;">
          <h3>Your Requested Product</h3>
          <p><strong>Product:</strong> ${productName}</p>
          <p><strong>Availability:</strong> Currently Unavailable</p>
        </div>

        <p>
          We appreciate your patience and understanding.
          We will be happy to assist you when this product becomes available again.
        </p>

        <p>
          Best Regards,<br/>
          <strong>Team RefurbBharat</strong><br/>
          Quality Refurbished Products. Smart Savings.
        </p>

      </div>
    `;
  }

  else {
    console.log("No email sent. Unsupported status:", status);
    return;
  }

  try {
    const info = await transporter.sendMail({
      from: `"RefurbBharat" <${process.env.SENDER_EMAIL}>`,
      to: customerEmail,
      subject,
      html,
    });

    console.log("Email accepted:", info.accepted);
    console.log("Email rejected:", info.rejected);
    console.log("Message ID:", info.messageId);

    return info;

  } catch (error) {
    console.error("Email sending failed:", error);
    throw error;
  }
};

module.exports = sendAvailability;
