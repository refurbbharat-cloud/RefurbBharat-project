
import { Link, useNavigate } from "react-router-dom";
import "../components/style/ProductCard.css";
import { useState } from "react";
import { Availability } from "../services/availability";

const ProductCard = ({ product }) => {
  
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

  // Increase quantity
  const increaseQuantity = () => {
    setQuantity((prev) => prev + 1);
  };

  // Decrease quantity (minimum 1)
  const decreaseQuantity = () => {
    setQuantity((prev) => Math.max(1, prev - 1));
  };

  // Availability API
  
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
          condition: condition,
          quantity: quantity,
          gstRate: product.gstRate,
          sellerType: product.sellerType || "refurbBharat"
      };

      try {
          const response = await Availability(requestData);

          // console.log("Availability Response:", response);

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
    <article className="product-card">

      <div className="product-image">
        <img
          src={product.images?.[0] || "/images/placeholder.png"}
          alt={product.name}
        />
      </div>

      <div className="condition-toggle">
        <button
          type="button"
          className={condition === "refurbished" ? "active" : ""}
          onClick={() => setCondition("refurbished")}
        >
          Refurbished
        </button>

        <button
          type="button"
          disabled={!isNewAvailable}
          className={condition === "new" ? "active" : ""}
          onClick={() => setCondition("new")}
        >
          New
        </button>
      </div>

      {/* Product Information */}
      <span className="product-brand">{product.brand}</span>

      <h3>{product.name}</h3>

      <p className="product-type">{product.type}</p>

      <div className="product-specs">
        <span>{product.connection}</span>
        <span>MIC {product.micTest}</span>
      </div>

      {/* Dynamic Price */}
      <div className="product-price">
        <span>₹{currentPrice?.toLocaleString("en-IN")}</span>

        {originalPrice != null && (
          <del>
            ₹{originalPrice.toLocaleString("en-IN")}
          </del>
        )}
      </div>

      {/* Quantity Selector */}
      <div className="quantity-selector">
        <span className="quantity-label">Quantity</span>

        <div className="quantity-controls">
          <button
            type="button"
            onClick={decreaseQuantity}
            disabled={quantity <= 1}
            aria-label="Decrease quantity"
          >
            −
          </button>

          <span>{quantity}</span>

          <button
            type="button"
            onClick={increaseQuantity}
            aria-label="Increase quantity"
          >
            +
          </button>
        </div>
      </div>

      {/* Product Actions */}
      <div className="product-actions">
        <button onClick={checkAvailability}>
          Check Availability
        </button>

        <Link
          to={`/product/${product.id}?condition=${encodeURIComponent(condition)}`}
          className="view-product"
        >
          View
        </Link>
      </div>

    </article>
  );
};

export default ProductCard;
