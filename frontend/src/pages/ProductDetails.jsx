
import React, { useState, useEffect } from "react";
import { Link, useParams, useSearchParams, useNavigate } from "react-router-dom";
import allProducts from "../data";
import "../components/style/ProductDetails.css";
import { Availability } from "../services/availability";

const ProductDetails = () => {
  const { id } = useParams();
  const [searchParam] = useSearchParams();
  const navigate = useNavigate();

  const [Quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState("");

  const product = allProducts.find((item) => item.id === id);
  const condition = searchParam.get("condition") || "refurbished";

  const isRefurbished = condition === "refurbished";

  const price = product
    ? isRefurbished
      ? product.refurbishedPrice
      : product.newPrice
    : null;

  const originalPrice = product
    ? isRefurbished
      ? product.refurbishedOriginalPrice
      : product.newOriginalPrice
    : null;

  const images = product
    ? product.images?.length
      ? product.images
      : product.image
        ? [product.image]
        : []
    : [];

  useEffect(() => {
    setSelectedImage(images[0] || "");
  }, [id]);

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

    if (price == null) {
      alert("This product is currently unavailable.");
      return;
    } 

    const requestData = {
          productId: product.id,
          productName: product.name,
          productPrice: price,
          condition: condition,
          quantity: Quantity,
          gstRate: product.gstRate,
          sellerType: product.sellerType || "refurbBharat"
    };
    console.log("Request Data for Availability:", requestData);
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
    <main className="product-details-page">

      {/* Breadcrumb */}
      <div className="details-breadcrumb">
        <Link to="/shop">Shop</Link>
        <span>/</span>
        <span>{product.category || product.type}</span>
        <span>/</span>
        <strong>{product.name}</strong>
      </div>

      {/* Main Product Section */}
      <section className="product-details">

        {/* LEFT: IMAGE GALLERY */}
        <div className="product-details-image">

          <div className="product-main-image">
            {selectedImage ? (
              <img
                src={selectedImage}
                alt={product.name}
              />
            ) : (
              <div className="product-image-placeholder">
                Image not available
              </div>
            )}
          </div>

          {images.length > 1 && (
            <div className="product-image-thumbnails">
              {images.map((image, index) => (
                <button
                  key={`${image}-${index}`}
                  type="button"
                  className={
                    selectedImage === image
                      ? "product-thumbnail active"
                      : "product-thumbnail"
                  }
                  onClick={() => setSelectedImage(image)}
                >
                  <img
                    src={image}
                    alt={`${product.name} view ${index + 1}`}
                  />
                </button>
              ))}
            </div>
          )}

        </div>

        {/* RIGHT: PRODUCT INFORMATION */}
        <div className="product-details-info">

          <div className="details-labels">
            <span className="details-brand">{product.brand}</span>

            <span className={
              isRefurbished
                ? "details-condition refurbished"
                : "details-condition new"
            }>
              {isRefurbished ? "Refurbished" : "Brand New"}
            </span>
          </div>

          <h1>{product.name}</h1>

          <p className="details-type">{product.type}</p>

          <p className="details-description">
            {product.description ||
              "Quality checked product selected for reliable everyday performance."}
          </p>

          {/* Price */}
          <div className="details-price">

            <strong>
              {price != null
                ? `₹${Number(price).toLocaleString("en-IN")}`
                : "Currently Unavailable"}
            </strong>

            {originalPrice != null && (
              <del>
                ₹{Number(originalPrice).toLocaleString("en-IN")}
              </del>
            )}

            {price != null && originalPrice > price && (
              <span className="details-savings">
                Save ₹{(originalPrice - price).toLocaleString("en-IN")}
              </span>
            )}

          </div>

          <p className="details-gst">
            GST: {product.gstRate ?? 0}% applicable
          </p>

          {/* Quantity */}
          <div className="details-quantity-row">

            <span>Quantity</span>

            <div className="quantity-controls">
              <button
                type="button"
                onClick={decreaseQuantity}
                disabled={Quantity <= 1}
              >
                −
              </button>

              <span>{Quantity}</span>

              <button
                type="button"
                onClick={increaseQuantity}
              >
                +
              </button>
            </div>

          </div>

          {/* Actions */}
          <div className="details-actions">

            <button
              className="add-cart-button"
              onClick={checkAvailability}
              disabled={price == null}
            >
              Check Availability
            </button>

            <Link to="/shop" className="continue-shopping">
              Continue Shopping
            </Link>

          </div>

          {/* Trust Information */}
          <div className="product-condition">
            <span>✓ Quality Checked</span>
            <span>✓ Tested & Inspected</span>
            <span>✓ Customer Support</span>
          </div>

        </div>
      </section>

      {/* Bottom Information */}
      <section className="details-bottom-section">

        {/* Specifications */}
        <div className="details-specifications-card">
          <h2>Product Specifications</h2>

          <div className="details-specifications">

            <div className="spec-item">
              <span className="spec-label">Connection</span>
              <strong>{product.connection || "N/A"}</strong>
            </div>

            <div className="spec-item">
              <span className="spec-label">Mic Test</span>
              <strong>{product.micTest || "N/A"}</strong>
            </div>

            <div className="spec-item">
              <span className="spec-label">Brand</span>
              <strong>{product.brand || "N/A"}</strong>
            </div>

            <div className="spec-item">
              <span className="spec-label">Category</span>
              <strong>{product.category || product.type || "N/A"}</strong>
            </div>

            <div className="spec-item">
              <span className="spec-label">Condition</span>
              <strong>{isRefurbished ? "Refurbished" : "New"}</strong>
            </div>

            <div className="spec-item">
              <span className="spec-label">GST Rate</span>
              <strong>{product.gstRate ?? 0}%</strong>
            </div>

          </div>
        </div>

        {/* Quality Information */}
        <div className="details-quality-card">
          <h2>Why Choose RefurbBharat?</h2>

          <div className="quality-item">
            <span>✓</span>
            <div>
              <strong>Quality Checked</strong>
              <p>Products are checked before being offered to customers.</p>
            </div>
          </div>

          <div className="quality-item">
            <span>✓</span>
            <div>
              <strong>Tested Products</strong>
              <p>Product functionality is inspected for reliable usage.</p>
            </div>
          </div>

          <div className="quality-item">
            <span>✓</span>
            <div>
              <strong>Customer Assistance</strong>
              <p>Our team will assist you with availability and ordering.</p>
            </div>
          </div>

        </div>

      </section>

    </main>
  );
};

export default ProductDetails;
