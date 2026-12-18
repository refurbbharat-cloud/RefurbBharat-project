
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "../components/style/LaptopCard.css";
import { Availability } from "../services/availability";

const LaptopCard = ({ product }) => {
  const [condition, setCondition] = useState("refurbished");
  const [quantity, setQuantity] = useState(1);

  const navigate = useNavigate();

  const isRefurbished = condition === "refurbished";

  const currentPrice = isRefurbished
    ? product.refurbishedPrice
    : product.newPrice;

  const originalPrice = isRefurbished
    ? product.refurbishedOriginalPrice
    : product.newOriginalPrice;

  const isNewAvailable = product.newPrice != null;

  const increaseQuantity = () => {
    setQuantity((prev) => prev + 1);
  };

  const decreaseQuantity = () => {
    setQuantity((prev) => Math.max(1, prev - 1));
  };

  const checkAvailability = async () => {
    const token = localStorage.getItem("token");

    if (!token) {
      alert("Please login to check availability.");
      navigate("/login");
      return;
    }

    if (currentPrice == null) {
      alert("This product is currently unavailable.");
      return;
    }

    const requestData = {
      productId: product.id,
      productName: product.name,
      productPrice: currentPrice,
      condition,
      quantity,
      gstRate: product.gstRate,
      sellerType: product.sellerType || "refurbBharat",
    };

    try {
      const response = await Availability(requestData);

      if (response.success) {
              alert(
                  response.message ||
                  "WE ARE GETTING YOUR REQUEST. REFURBBHARAT TEAM WILL CONTACT YOU WITHIN 24 HOURS"
              );
          }

      } catch (error) {
          console.error("Availability Error:", error);

          alert(
              error.response?.data?.message ||
              error.message ||
              "Something went wrong."
          );
      }
  };

  return (
    <article className="laptop-card">

      {/* Laptop Image */}
      <div className="laptop-card-image">

        <img
          src={product.images?.[0] || "/images/placeholder.png"}
          alt={product.name}
          className="laptop-main-image"
        />

        {product.images?.[1] && (
          <img
            src={product.images[1]}
            alt={`${product.name} alternate view`}
            className="laptop-hover-image"
          />
        )}

        <span className={
          isRefurbished
            ? "laptop-condition refurbished"
            : "laptop-condition new"
        }>
          {isRefurbished ? "Refurbished" : "Brand New"}
        </span>

      </div>

      {/* Product Content */}
      <div className="laptop-card-content">

        {/* Condition Toggle */}
        <div className="condition-toggle">

          <button
            type="button"
            className={isRefurbished ? "active" : ""}
            onClick={() => setCondition("refurbished")}
          >
            Refurbished
          </button>

          <button
            type="button"
            disabled={!isNewAvailable}
            className={!isRefurbished ? "active" : ""}
            onClick={() => setCondition("new")}
          >
            New
          </button>

        </div>

        {/* Brand and Name */}
        <span className="laptop-brand">
          {product.brand}
        </span>

        <h3 className="laptop-product-name">
          {product.name}
        </h3>

        <p className="laptop-product-category">
          {product.category || "Laptop"}
        </p>

        {/* Specifications */}
        <div className="laptop-card-specs">

          <div className="laptop-spec">
            <small>PROCESSOR</small>
            <strong>{product.specifications?.processor || "N/A"}</strong>
          </div>

          <div className="laptop-spec">
            <small>RAM</small>
            <strong>{product.specifications?.ram || "N/A"}</strong>
          </div>

          <div className="laptop-spec">
            <small>STORAGE</small>
            <strong>{product.specifications?.storage || "N/A"}</strong>
          </div>

          <div className="laptop-spec">
            <small>DISPLAY</small>
            <strong>{product.specifications?.display || "N/A"}</strong>
          </div>

        </div>

        {/* Price */}
        <div className="laptop-card-price">

          <div className="laptop-price-row">

            <strong className="laptop-current-price">
              {currentPrice != null
                ? `₹${Number(currentPrice).toLocaleString("en-IN")}`
                : "Unavailable"}
            </strong>

            {originalPrice != null && (
              <del className="laptop-original-price">
                ₹{Number(originalPrice).toLocaleString("en-IN")}
              </del>
            )}

          </div>

          <span className="laptop-gst">
            GST: {product.gstRate ?? 0}% applicable
          </span>

        </div>

        {/* Quantity */}
        <div className="laptop-quantity-row">

          <span>Quantity</span>

          <div className="quantity-controls">

            <button
              type="button"
              onClick={decreaseQuantity}
              disabled={quantity <= 1}
            >
              −
            </button>

            <span>{quantity}</span>

            <button
              type="button"
              onClick={increaseQuantity}
            >
              +
            </button>

          </div>

        </div>

        {/* Warranty */}
        {product.warranty && (
          <div className="laptop-extra-info">
            <span>✓ {product.warranty} Warranty</span>
          </div>
        )}

        {/* Benefits */}
        {product.benefits?.length > 0 && (
          <div className="laptop-benefits">
            {product.benefits.slice(0, 2).map((benefit, index) => (
              <span key={index}>✓ {benefit}</span>
            ))}
          </div>
        )}

        {/* Actions */}
        <div className="laptop-card-actions">

          <Link
            to={`/laptopdetails/${product.id}?condition=${encodeURIComponent(condition)}`}
            className="laptop-view-button"
          >
            View Details
          </Link>

          <button
            className="laptop-cart-button"
            onClick={checkAvailability}
            disabled={currentPrice == null}
          >
            Check Availability
          </button>

        </div>

      </div>
    </article>
  );
};

export default LaptopCard;
