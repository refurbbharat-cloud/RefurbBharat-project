
import React, { useState, useEffect } from "react";
import "../components/style/SellerProducts.css";
import { useNavigate } from "react-router-dom";

const SellProduct = () => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const navigate = useNavigate();

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                const response = await fetch(
                    "http://localhost:5000/api/sell/approved"
                );

                const result = await response.json();

                if (!response.ok || !result.success) {
                    throw new Error(
                        result.message || "Unable to fetch products"
                    );
                }

                setProducts(result.data || []);

            } catch (error) {
                console.error("Error fetching products:", error);
                setError(error.message);
            } finally {
                setLoading(false);
            }
        };

        fetchProducts();
    }, []);

    const openProduct = (id) => {
        navigate(`/sell-product/${id}`);
    };

    return (
        <div className="seller-products-page">

            {/* PAGE HERO SECTION */}
            <section className="seller-hero">

                <div className="seller-hero-content">

                    <span className="seller-hero-badge">
                        RefurbBharat Marketplace
                    </span>

                    <h1>
                        Discover Products From
                        <span> Independent Sellers</span>
                    </h1>

                    <p>
                        Explore quality products listed by sellers on
                        RefurbBharat. Find the right product at a
                        competitive price.
                    </p>

                    <div className="seller-hero-points">
                        <span>✓ Multiple Product Categories</span>
                        <span>✓ Transparent Product Pricing</span>
                        <span>✓ Secure Checkout</span>
                    </div>

                    <button
                        className="seller-hero-btn"
                        onClick={() =>
                            document.getElementById("seller-listings")
                                ?.scrollIntoView({ behavior: "smooth" })
                        }
                    >
                        Explore Products →
                    </button>

                </div>

                <div className="seller-hero-visual">
                    <div className="hero-floating-card">
                        <span className="hero-card-icon">🛍️</span>
                        <div>
                            <strong>Seller Marketplace</strong>
                            <p>Explore available listings</p>
                        </div>
                    </div>
                </div>

            </section>


            {/* MARKETPLACE INFORMATION */}
            <section className="seller-benefits">

                <div className="seller-benefit-card">
                    <span className="benefit-icon">✓</span>
                    <div>
                        <h3>Approved Listings</h3>
                        <p>Products displayed after approval.</p>
                    </div>
                </div>

                <div className="seller-benefit-card">
                    <span className="benefit-icon">₹</span>
                    <div>
                        <h3>Transparent Pricing</h3>
                        <p>View the listed product price upfront.</p>
                    </div>
                </div>

                <div className="seller-benefit-card">
                    <span className="benefit-icon">🔒</span>
                    <div>
                        <h3>Secure Checkout</h3>
                        <p>Complete purchases through our checkout.</p>
                    </div>
                </div>

            </section>


            {/* PRODUCT LISTING SECTION */}
            <section
                className="seller-listings-section"
                id="seller-listings"
            >

                <div className="seller-section-header">

                    <div>
                        <span className="section-subtitle">
                            EXPLORE MARKETPLACE
                        </span>

                        <h2>Seller Listed Products</h2>

                        <p>
                            Browse products available from independent sellers.
                        </p>
                    </div>

                    {!loading && !error && (
                        <div className="product-count">
                            {products.length} Products Available
                        </div>
                    )}

                </div>


                {/* LOADING */}
                {loading && (
                    <div className="seller-loading">
                        <div className="loading-spinner"></div>
                        <p>Loading seller products...</p>
                    </div>
                )}


                {/* ERROR */}
                {!loading && error && (
                    <div className="seller-error">
                        <h3>Unable to load products</h3>
                        <p>{error}</p>
                    </div>
                )}


                {/* EMPTY STATE */}
                {!loading && !error && products.length === 0 && (
                    <div className="seller-empty-state">
                        <span>🛍️</span>
                        <h3>No Products Available</h3>
                        <p>
                            There are currently no approved seller products.
                            Please check back later.
                        </p>
                    </div>
                )}


                {/* PRODUCT GRID */}
                {!loading && !error && products.length > 0 && (

                    <div className="seller-products-grid">

                        {products.map((product) => (

                            <div
                                key={product._id}
                                className="seller-product-card"
                                onClick={() => openProduct(product._id)}
                            >

                                {/* PRODUCT IMAGE */}
                                <div className="seller-product-image">

                                    <span className="approved-badge">
                                        ✓ Approved Listing
                                    </span>

                                    <img
                                        src={product.images?.[0]}
                                        alt={`${product.brand} ${product.model}`}
                                        loading="lazy"
                                    />

                                    <span className="condition-overlay">
                                        {product.condition}
                                    </span>

                                </div>


                                {/* PRODUCT DETAILS */}
                                <div className="seller-product-details">

                                    <span className="product-type">
                                        {product.productType}
                                    </span>

                                    <h3>
                                        {product.brand} {product.model} 
                                    </h3>

                                    <div className="seller-quantity">
                                        <span>Available Stock</span>
                                        <strong>{product.quantity} Units</strong>
                                    </div>

                                    <div className="seller-price-section">

                                        <span>Listed Price</span>

                                        <p className="seller-product-price">
                                            ₹
                                            {Number(
                                                product.expectedPrice
                                            ).toLocaleString("en-IN")}
                                        </p>

                                    </div>


                                    <button
                                        className="view-product-btn"
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            openProduct(product._id);
                                        }}
                                    >
                                        View Details
                                        <span>→</span>
                                    </button>

                                </div>

                            </div>

                        ))}

                    </div>
                )}

            </section>


            {/* HOW SELLER MARKETPLACE WORKS */}
            <section className="seller-marketplace-info">

                <div className="marketplace-info-heading">
                    <span>HOW IT WORKS</span>
                    <h2>Shopping From Seller Listings</h2>
                    <p>
                        Discover products listed by independent sellers
                        through the RefurbBharat marketplace.
                    </p>
                </div>

                <div className="marketplace-steps">

                    <div className="marketplace-step">
                        <span>01</span>
                        <h3>Explore Products</h3>
                        <p>
                            Browse available products and compare their
                            prices and conditions.
                        </p>
                    </div>

                    <div className="marketplace-step">
                        <span>02</span>
                        <h3>Check Product Details</h3>
                        <p>
                            Review the product images, specifications,
                            description and condition.
                        </p>
                    </div>

                    <div className="marketplace-step">
                        <span>03</span>
                        <h3>Place Your Order</h3>
                        <p>
                            Add your selected product to the cart and
                            proceed to checkout.
                        </p>
                    </div>

                    <div className="marketplace-step">
                        <span>04</span>
                        <h3>Secure Payment</h3>
                        <p>
                            Complete payment through the available
                            checkout process.
                        </p>
                    </div>

                </div>

            </section>


            {/* CUSTOMER INFORMATION */}
            <section className="seller-disclaimer">

                <span>ℹ</span>

                <div>
                    <h3>Important Information</h3>
                    <p>
                        Seller-listed products are offered by independent
                        sellers. Product condition, images and descriptions
                        are provided in the respective listings. Please
                        review all product details before placing an order.
                        Applicable GST will be calculated separately
                        during checkout.
                    </p>
                </div>

            </section>

        </div>
    );
};

export default SellProduct;
