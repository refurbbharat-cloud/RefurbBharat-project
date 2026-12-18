
import React, { useState } from "react";
import { useParams, useSearchParams, Link, useNavigate } from "react-router-dom";
import laptop from "../data/laptops";
import "../components/style/LaptopDetails.css";

const LaptopDetails = () => {
  const { id } = useParams();
  const [searchParam] = useSearchParams();
  const navigate = useNavigate();

  const [Quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState(0);

  const product = laptop.find((item) => item.id === id);
  const condition = searchParam.get("condition") || "refurbished";

  const isRefurbished = condition === "refurbished";

  const currentPrice = isRefurbished
    ? product?.refurbishedPrice
    : product?.newPrice;

  const originalPrice = isRefurbished
    ? product?.refurbishedOriginalPrice
    : product?.newOriginalPrice;

  if (!product) {
    return (
      <main className="product-not-found">
        <h2>Product not found</h2>
        <Link to="/shop">Back to Shop</Link>
      </main>
    );
  }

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

    try {
      const response = await fetch(
        "http://localhost:5000/api/availability",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            productId: product.id,
            productName: product.name,
            productPrice: currentPrice,
            condition,
            quantity: Quantity,
            gstRate: product.gstRate,
            sellerType: product.sellerType || "refurbBharat",
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Request failed.");
      }

      alert("Availability request submitted successfully.");
    } catch (error) {
      alert(error.message || "Something went wrong.");
    }
  };

  const specifications = [
    ["Processor", product.specifications?.processor],
    ["Graphics", product.specifications?.graphics],
    ["Storage", product.specifications?.storage],
    ["Memory", product.specifications?.ram],
    ["Display", product.specifications?.display],
    ["Dimensions", product.specifications?.dimensions],
    ["Weight", product.specifications?.weight],
  ].filter((item) => item[1]);

  return (
    <main className="laptop-details-page">

      <div className="laptop-breadcrumb">
        <Link to="/shop">Shop</Link>
        <span>/</span>
        <span>{product.category}</span>
        <span>/</span>
        <strong>{product.name}</strong>
      </div>

      {/* MAIN PRODUCT SECTION */}
      <section className="laptop-main-card">

        {/* LEFT: IMAGE GALLERY */}
        <div className="laptop-gallery">

          <div className="laptop-main-image">
            <img
              src={product.images?.[selectedImage]}
              alt={product.name}
            />
          </div>

          <div className="laptop-thumbnails">
            {product.images?.map((image, index) => (
              <button
                type="button"
                key={index}
                className={
                  selectedImage === index
                    ? "laptop-thumbnail active"
                    : "laptop-thumbnail"
                }
                onClick={() => setSelectedImage(index)}
              >
                <img src={image} alt={`${product.name} ${index + 1}`} />
              </button>
            ))}
          </div>

        </div>

        {/* RIGHT: PRODUCT INFORMATION */}
        <div className="laptop-info">

          <div className="laptop-top-labels">
            <span className="laptop-category-label">
              {product.category}
            </span>

            <span className={
              isRefurbished ? "condition-label refurbished" : "condition-label new"
            }>
              {isRefurbished ? "Refurbished" : "Brand New"}
            </span>
          </div>

          <h1>{product.name}</h1>

          <div className="laptop-brand-rating">
            <span>Brand: <strong>{product.brand}</strong></span>

            {product.rating && (
              <span className="laptop-rating">
                ★ {product.rating}/5
              </span>
            )}
          </div>

          <p className="laptop-short-description">
            {product.description ||
              "A quality laptop selected for reliable performance and everyday productivity."}
          </p>

          <div className="laptop-price-area">

            <div className="laptop-price">
              ₹{Number(currentPrice || 0).toLocaleString("en-IN")}
            </div>

            {originalPrice != null && (
              <del>
                ₹{Number(originalPrice).toLocaleString("en-IN")}
              </del>
            )}

            {originalPrice > currentPrice && currentPrice != null && (
              <span className="laptop-savings">
                Save ₹{(originalPrice - currentPrice).toLocaleString("en-IN")}
              </span>
            )}

          </div>

          <p className="laptop-tax-note">
            GST: {product.gstRate ?? 0}% applicable
          </p>

          <div className="laptop-quantity-row">
            <span>Quantity</span>

            <div className="laptop-quantity-control">
              <button type="button" onClick={decreaseQuantity}>−</button>
              <span>{Quantity}</span>
              <button type="button" onClick={increaseQuantity}>+</button>
            </div>
          </div>

          <button
            className="laptop-availability-btn"
            onClick={checkAvailability}
            disabled={currentPrice == null}
          >
            Check Availability
          </button>

          <div className="laptop-trust-info">
            <span>✓ Quality Checked</span>
            <span>✓ Secure Payment</span>
            <span>✓ Customer Support</span>
          </div>

        </div>
      </section>

      {/* SPECIFICATIONS AND BENEFITS */}
      <section className="laptop-extra-section">

        <div className="laptop-specifications-card">
          <h2>Technical Specifications</h2>

          <div className="laptop-spec-grid">
            {specifications.map(([label, value]) => (
              <div className="laptop-spec-item" key={label}>
                <span>{label}</span>
                <strong>{value}</strong>
              </div>
            ))}
          </div>
        </div>

        <div className="laptop-benefits-card">
          <h2>Product Benefits</h2>

          {product.benefits?.length > 0 ? (
            <ul>
              {product.benefits.map((benefit, index) => (
                <li key={index}>✓ {benefit}</li>
              ))}
            </ul>
          ) : (
            <p>Quality checked and ready for your everyday needs.</p>
          )}

          {product.warranty && (
            <div className="laptop-warranty">
              <span>🛡</span>
              <div>
                <strong>{product.warranty} Warranty</strong>
                <p>Added peace of mind with your purchase.</p>
              </div>
            </div>
          )}
        </div>

      </section>

    </main>
  );
};

export default LaptopDetails;
