import React, { useState } from "react";
import "../components/style/TrackOrder.css";
import {trackOrder} from "../services/trackOrder";


const TrackOrder = () => {
  const [orderId, setOrderId] = useState("");
  const [order, setOrder] = useState(null);
  const [error, setError] = useState("");

  

const handleTrackOrder = async (event) => {
    event.preventDefault();

    if (!orderId.trim()) {
        setError("Please enter your order ID.");
        return;
    }

    setError("");
    setOrder(null);

    try {
        const response = await trackOrder(orderId.trim());

        console.log("Full Response:", response);
        console.log("Success:", response?.success);
        console.log("Order:", response?.order);

        // Check the actual order object
        if (response?.order?.orderNumber) {

            setOrder(response.order);
            setError("");

            console.log("Order found successfully!");

        } else {

            setError(
                response?.message || "Order not found."
            );
        }

    } catch (error) {
        console.error("Tracking Error:", error);

        setOrder(null);

        setError(
            error.response?.data?.message ||
            "Unable to track order. Please try again."
        );
    }
};



  return (
    <div className="track-order-page">

      <div className="track-order-container">

        <div className="track-order-header">
          <span>REFURBBHARAT</span>

          <h1>Track Your Order</h1>

          <p>
            Enter your order ID to check the current status of your order.
          </p>
        </div>

        <form onSubmit={handleTrackOrder} className="track-order-form">

          <label>Order ID</label>

          <div className="track-input-group">
            <input
              type="text"
              placeholder="Enter your order ID"
              value={orderId}
              onChange={(e) => setOrderId(e.target.value)}
            />

            <button type="submit">
              Track Order
            </button>
          </div>

        </form>

        {error && (
          <div className="track-error">
            {error}
          </div>
        )}

        {order && (
          <div className="order-status-card">

            <div className="order-status-top">
              <div>
                <span>Order ID</span>
                <strong>{order.orderNumber}</strong>

                <span>Product Name</span>
                <strong>{order.ordername}</strong>

                <span>total Amount</span>
                <strong>{order.orderAmount} <pre>{order.paymentStatus}</pre></strong>
              </div>

              <div className="status-badge">
                {order.orderStatus}
              </div>
            </div>

            

            <div className="order-status-line">

              <div className="status-step active">
                <div className="status-circle">✓</div>
                <span>Order Placed</span>
              </div>

              <div
                className={`status-step ${
                  ["Processing", "Shipped", "Delivered"].includes(
                    order.orderStatus
                  )
                    ? "active"
                    : ""
                }`}
              >
                <div className="status-circle">✓</div>
                <span>Processing</span>
              </div>

              <div
                className={`status-step ${
                  ["Shipped", "Delivered"].includes(order.orderStatus)
                    ? "active"
                    : ""
                }`}
              >
                <div className="status-circle">✓</div>
                <span>Shipped</span>
              </div>

              <div
                className={`status-step ${
                  order.orderStatus === "Delivered" ? "active" : ""
                }`}
              >
                <div className="status-circle">✓</div>
                <span>Delivered</span>
              </div>

            </div>

          </div>
        )}

      </div>
    </div>
  );
};

export default TrackOrder;