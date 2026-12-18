import React, { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import "../components/style/PaymentSucess.css";

const PaymentSuccess = () => {
  const [searchParams] = useSearchParams();
  const orderId = searchParams.get("order_id");

  const [paymentStatus, setPaymentStatus] = useState("Verifying...");
  const [order, setOrder] = useState(null);

  useEffect(() => {
    const verifyPayment = async () => {
      if (!orderId) {
        setPaymentStatus("Payment verification failed");
        return;
      }

      try {
        const response = await fetch(
          `http://localhost:5000/api/payment/verify/${orderId}`
        );

        const data = await response.json();

        console.log("Payment verification response:", data);

        if (data.success && data.paymentStatus === "Paid") {
          setPaymentStatus("Paid");
          setOrder(data.order);
        } else {
          setPaymentStatus(data.paymentStatus || "Pending");
        }
      } catch (error) {
        console.error("Payment verification error:", error);
        setPaymentStatus("Verification Failed");
      }
    };

    verifyPayment();
  }, [orderId]);

  if (paymentStatus === "Verifying...") {
    return (
      <div className="payment-success-page">
        <div className="payment-success-card">
          <h1>Verifying Payment...</h1>

          <p className="success-message">
            Please wait while we confirm your payment.
          </p>
        </div>
      </div>
    );
  }

  if (paymentStatus !== "Paid") {
    return (
      <div className="payment-success-page">
        <div className="payment-success-card">
          <p className="success-label">
            PAYMENT STATUS
          </p>

          <h1>{paymentStatus}</h1>

          <p className="success-message">
            We are unable to confirm your payment at the moment.
            Please check your order status shortly.
          </p>

          {orderId && (
            <div className="success-order-number">
              <span>Order Number</span>
              <strong>{orderId}</strong>
            </div>
          )}

          <div className="success-actions">
            <Link to="/" className="continue-shopping">
              Continue Shopping
            </Link>

            <Link to="/shop" className="view-products">
              View Products
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="payment-success-page">
      <div className="payment-success-card">

        <div className="success-icon">
          ✓
        </div>

        <p className="success-label">
          PAYMENT SUCCESSFUL
        </p>

        <h1>
          Thank You for Your Order!
        </h1>

        <p className="success-message">
          Your payment has been successfully completed
          and your order has been confirmed.
        </p>

        {orderId && (
          <div className="success-order-number">
            <span>Order Number</span>
            <strong>{orderId}</strong>
          </div>
        )}

        <div className="success-actions">
          <Link to="/" className="continue-shopping">
            Continue Shopping
          </Link>
        </div>

      </div>
    </div>
  );
};

export default PaymentSuccess;