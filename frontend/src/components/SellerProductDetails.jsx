
import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import "../components/style/SellerProductDetails.css";
import { useCart } from "../context/CartContext";
import api from "../services/api";

const SellerProductDetails = () => {

    const { id } = useParams();

    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [selectedImage, setSelectedImage] = useState("");
    const [purchaseLoading, setPurchaseLoading] = useState(false);
    const [selectedQuantity, setSelectedQuantity] = useState(1);


    const [offerPrice, setOfferPrice] = useState("");
    const [bidQuantity, setBidQuantity] = useState(1);

    const [buyerState, setbuyerState] = useState("");
    const [showBidForm, setShowBidForm] = useState(false);

    const [isSubmittingBid, setisSubmittingBid] = useState(false);
    const [bidSuccess, setBidSuccess] = useState("");

    const [hasAlreadyBid, setHasAlreadyBid] = useState(false);
    const [bidCheckLoading, setBidCheckLoading] = useState(true);   


    const { addToCart } = useCart();
    const navigate = useNavigate();

    const indianStates = [
        "Andhra Pradesh","Arunachal Pradesh","Assam","Bihar","Chhattisgarh",
        "Goa","Gujarat","Haryana","Himachal Pradesh","Jharkhand","Karnataka",
        "Kerala","Madhya Pradesh","Maharashtra","Manipur","Meghalaya","Mizoram",
        "Nagaland","Odisha","Punjab","Rajasthan","Sikkim","Tamil Nadu","Telangana","Tripura","Uttar Pradesh","Uttarakhand","West Bengal",
        "Andaman and Nicobar Islands","Chandigarh",
        "Dadra and Nagar Haveli and Daman and Diu","Delhi","Jammu and Kashmir",
        "Ladakh","Lakshadweep","Puducherry","other"];


    const availableStock = Math.max(
            0,
            Number(product?.quantity) || 0
        );

    const checkExistingBid = async () => {
        try {
            const response = await api.get(`/bids/check/${id}`);

            setHasAlreadyBid(response.data.hasBid);

        } catch (error) {
            console.log("Bid check error:", error.response?.data);
        } finally {
            setBidCheckLoading(false);
        }
    };

    useEffect(() => {

        const fetchProduct = async () => {

            try {

                const response = await fetch(
                    `http://localhost:5000/api/sell/approved/${id}`
                );

                const result = await response.json();

                if (!response.ok || !result.success) {
                    throw new Error(
                        result.message || "Unable to fetch product"
                    );
                }

                setProduct(result.data);
                setSelectedImage(result.data.images?.[0] || "");

                if(id) {
                    await checkExistingBid();
                }

            } catch (err) {

                setError(err.message);

            } finally {

                setLoading(false);

            }
        };

        fetchProduct();

    }, [id]);


    // =====================================
    // BUY NOW
    // =====================================

    
const handleBuyNow = async () => {
        try {
            if (availableStock <= 0) {
                setError("This product is currently out of stock.");
                return;
            }

            if (selectedQuantity > availableStock) {
                setError(`Only ${availableStock} units are available.`);
                return;
            }

            setPurchaseLoading(true);
            setError("");

            const response = await fetch(
                `http://localhost:5000/api/sell/approved/${id}/buy`
            );

            const result = await response.json();

            if (!response.ok || !result.success || !result.data) {
                throw new Error(
                    result.message || "Unable to process purchase"
                );
            }

            const sellerCartProduct = {
                ...result.data,
                id: result.data.id || result.data._id,
                name: `${result.data.brand} ${result.data.model}`,
                price: Number(result.data.price),
                quantity: selectedQuantity,
                isSellerProduct: true,
            };

            addToCart(sellerCartProduct);

            navigate("/checkout");

        } catch (error) {
            setError(error.message);
        } finally {
            setPurchaseLoading(false);
        }
    };


    
    const handleBidSubmit = async (e) => {
        e.preventDefault();

        setError("");
        setBidSuccess("");

        const price = Number(offerPrice);
        const quantity = Number(bidQuantity);

        if (
            !Number.isFinite(price) ||
            price <= 0 ||
            !Number.isInteger(quantity) ||
            quantity < 1 ||
            !buyerState
        ) {
            setError("Please enter a valid bid price, quantity and state.");
            return;
        }

        // Check requested bid quantity against available stock
        const availableStock = Number(product?.quantity) || 0;

        if (quantity > availableStock) {
            setError(`Only ${availableStock} units are available for bidding.`);
            setBidSuccess(`Only ${availableStock} units are available for bidding.`);
            return;
        }
        setisSubmittingBid(true);

        try {
            const response = await api.post("/bids", {
                productId: product._id,
                bidPrice: price,
                quantity,
                buyerState,
            });

            setBidSuccess(
                "Thank you for choosing RefurbBharat! Your bid has been submitted successfully. Our team will review your offer and contact you regarding the next steps."
            );

            setHasAlreadyBid(true);

            setTimeout(() => {
                setShowBidForm(false);
                setBidSuccess("");
            }, 2000);

        } catch (error) {
            console.error("Bid submission error:", error.response?.data);

            setError(
                error.response?.data?.message ||
                "Something went wrong while submitting your bid."
            );
        } finally {
            setisSubmittingBid(false);
        }
    };


    if (loading) {
        return (
            <div className="seller-details-loading">
                <div className="details-spinner"></div>
                <p>Loading product details...</p>
            </div>
        );
    }

    if (error && !product) {
        return (
            <div className="seller-details-error">
                <h2>Unable to load product</h2>
                <p>{error}</p>
                <button onClick={() => navigate("/seller-products")}>
                    Back to Seller Products
                </button>
            </div>
        );
    }

    if (!product) {
        return <p>Product not found.</p>;
    }


    const formattedPrice = Number(product.expectedPrice).toLocaleString("en-IN");


    return (

        <div className="seller-details-page">

            {/* =====================================
                MAIN PRODUCT SECTION
            ===================================== */}

            <div className="seller-details-container">


                {/* LEFT: PRODUCT IMAGE GALLERY */}

                <div className="details-gallery">

                    <div className="main-image">

                        <img
                            src={selectedImage || product.images?.[0]}
                            alt={`${product.brand} ${product.model}`}
                        />

                        <span className="gallery-product-badge">
                            Seller Listed
                        </span>

                    </div>


                    <div className="thumbnail-list">

                        {product.images?.map((image, index) => (

                            <img
                                key={index}
                                src={image}
                                alt={`${product.model} ${index + 1}`}
                                className={
                                    (selectedImage || product.images?.[0]) === image
                                        ? "active-thumbnail"
                                        : ""
                                }
                                onClick={() => setSelectedImage(image)}
                            />

                        ))}

                    </div>

                </div>


                {/* RIGHT: PRODUCT INFORMATION */}

                <div className="details-information">

                    <span className="seller-tag">
                        ✓ Approved Seller Listing
                    </span>


                    <h1>
                        {product.brand} {product.model}
                    </h1>


                    <p className="product-category">
                        {product.productType}
                    </p>


                    {/* CONDITION */}

                    <div className="product-condition">

                        <span>Product Condition</span>

                        <strong>
                            {product.condition}
                        </strong>

                    </div>


                    {/* PRICE */}

                    <div className="seller-price-container">

                        <span className="price-label">
                            Listed Product Price
                        </span>

                        <h2 className="product-price">
                            ₹{formattedPrice}
                        </h2>

                        <p className="price-subtitle">
                            Applicable GST will be calculated separately at checkout.
                        </p>

                    </div>


                    {/* AVAILABLE QUANTITY SELECTOR */}

                    <div className="purchase-quantity-section">

                        <div className="quantity-heading">
                            <span>Choose Quantity</span>

                            <span className="stock-label">
                                {availableStock > 0
                                    ? `${availableStock} Available`
                                    : "Out of Stock"}
                            </span>
                        </div>

                        <div className="quantity-selector">

                            <button
                                type="button"
                                onClick={() =>
                                    setSelectedQuantity(prev => Math.max(1, prev - 1))
                                }
                                disabled={selectedQuantity <= 1}
                            >
                                −
                            </button>

                            <span>{selectedQuantity}</span>

                            <button
                                type="button"
                                onClick={() =>
                                    setSelectedQuantity(prev =>
                                        Math.min(availableStock, prev + 1)
                                    )
                                }
                                disabled={selectedQuantity >= availableStock}
                            >
                                +
                            </button>

                        </div>

                        <p className="quantity-hint">
                            Maximum {availableStock} units per order
                        </p>

                    </div>



                    {/* DESCRIPTION */}

                    <div className="product-description-section">

                        <h3>Product Description</h3>

                        <p className="product-description">
                            {product.description || "No product description available."}
                        </p>

                    </div>


                    {/* PRODUCT HIGHLIGHTS */}

                    <div className="seller-product-highlights">

                        <div className="highlight-item">

                            <span className="highlight-icon">✓</span>

                            <div>
                                <strong>Approved Listing</strong>
                                <p>Approved for marketplace display</p>
                            </div>

                        </div>


                        <div className="highlight-item">

                            <span className="highlight-icon">📦</span>

                            <div>
                                <strong>Independent Seller</strong>
                                <p>Listed by a third-party seller</p>
                            </div>

                        </div>


                        <div className="highlight-item">

                            <span className="highlight-icon">🔒</span>

                            <div>
                                <strong>Secure Checkout</strong>
                                <p>Checkout through RefurbBharat</p>
                            </div>

                        </div>

                    </div>


                    <div className="product-action-buttons">

                        <div>
                        <button
                            className="bid-now-btn"
                            disabled={hasAlreadyBid || bidCheckLoading}
                            onClick={() => {
                                setShowBidForm(true);
                                setBidSuccess("");
                            }}
                        >
                            {bidCheckLoading
                                ? "Checking..."
                                : hasAlreadyBid
                                ? "Bid Already Submitted"
                                : "Place a Bid"}
                        </button>
                    </div>  

                        <button
                            className="buy-now-btn"
                            onClick={handleBuyNow}
                            disabled={purchaseLoading || availableStock <= 0}
                        >
                            {purchaseLoading
                                ? "Processing..."
                                : availableStock <= 0
                                ? "Out of Stock"
                                : `Buy ${selectedQuantity} Now →`}
                        </button>

                    </div>

                    {hasAlreadyBid && (
                        <p className="bid-already-message">
                            You have already submitted a bid for this product.
                            Thank you for your interest in RefurbBharat!
                        </p>
                    )}

                    {showBidForm && (
                        <div className="bid-modal-overlay">
                            <div className="bid-modal">

                                <button
                                    className="bid-modal-close"
                                    onClick={() => setShowBidForm(false)}
                                    type="button"
                                >
                                    &times;
                                </button>

                                <h2>Place Your Bid</h2>

                                <p>
                                    Submit your best offer to RefurbBharat.
                                </p>

                                <form onSubmit={handleBidSubmit}>

                                    <label>Bid Price (₹)</label>
                                    <input
                                        type="number"
                                        value={offerPrice}
                                        onChange={(e) => setOfferPrice(e.target.value)}
                                        placeholder="Enter your bid price"
                                        min="1"
                                        required
                                    />

                                    <label>Quantity</label>
                                    <input
                                        type="number"
                                        value={bidQuantity}
                                        onChange={(e) => setBidQuantity(e.target.value)}
                                        min="1"
                                        required
                                    />

                                    <label>Your State</label>
                                    <select
                                        value={buyerState}
                                        onChange={(e) => setbuyerState(e.target.value)}
                                        required
                                    >
                                        <option value="">Select your state</option>

                                        {indianStates.map((state) => (
                                            <option key={state} value={state}>
                                                {state}
                                            </option>
                                        ))}
                                    </select>

                                    <button
                                        type="submit"
                                        disabled={isSubmittingBid}
                                    >
                                        {isSubmittingBid
                                            ? "Submitting Bid..."
                                            : "Submit Bid"}
                                    </button>

                                </form>

                                {bidSuccess && (
                                    <div className="bid-success-message">
                                        {bidSuccess}
                                    </div>
                                )}

                            </div>
                        </div>
                    )}


                    {error && (
                        <p className="error-message">
                            {error}
                        </p>
                    )}


                    <p className="action-note">
                        Secure checkout. GST and applicable charges
                        will be calculated separately.
                    </p>


                    {/* PURCHASE INFORMATION */}

                    <div className="seller-purchase-information">

                        <h3>Purchase Information</h3>

                        <div className="purchase-info-row">
                            <span>Product Price</span>
                            <strong>₹{formattedPrice}</strong>
                        </div>

                        <div className="purchase-info-row">
                            <span>Condition</span>
                            <strong>{product.condition}</strong>
                        </div>

                        <div className="purchase-info-row">
                            <span>Category</span>
                            <strong>{product.productType}</strong>
                        </div>

                        <div className="purchase-info-row">
                            <span>GST</span>
                            <strong>Calculated at checkout</strong>
                        </div>

                        <p className="purchase-info-note">
                            Your final payable amount, including applicable
                            GST, will be displayed before payment.
                        </p>

                    </div>

                </div>

            </div>


            {/* =====================================
                PRODUCT SPECIFICATIONS
            ===================================== */}

            <section className="additional-product-info">

                <div className="additional-info-heading">

                    <span>PRODUCT DETAILS</span>

                    <h2>Product Information</h2>

                    <p>
                        Important information about this seller-listed product.
                    </p>

                </div>


                <div className="specification-row">
                    <span>Brand</span>
                    <strong>{product.brand}</strong>
                </div>


                <div className="specification-row">
                    <span>Model</span>
                    <strong>{product.model}</strong>
                </div>


                <div className="specification-row">
                    <span>Product Type</span>
                    <strong>{product.productType}</strong>
                </div>


                <div className="specification-row">
                    <span>Condition</span>
                    <strong>{product.condition}</strong>
                </div>


                <div className="specification-row">
                    <span>Listing Type</span>
                    <strong>Third-Party Seller Product</strong>
                </div>


                <div className="specification-row">
                    <span>Listed Price</span>
                    <strong>₹{formattedPrice}</strong>
                </div>

            </section>


            {/* =====================================
                HOW TO PURCHASE
            ===================================== */}

            <section className="seller-details-how-it-works">

                <div className="details-section-heading">

                    <span>SHOP WITH CONFIDENCE</span>

                    <h2>How To Purchase</h2>

                    <p>
                        Follow these simple steps to purchase
                        seller-listed products.
                    </p>

                </div>


                <div className="details-purchase-steps">

                    <div className="details-step">

                        <span>01</span>

                        <h3>Explore Product</h3>

                        <p>
                            Review product images, description,
                            condition and pricing.
                        </p>

                    </div>


                    <div className="details-step">

                        <span>02</span>

                        <h3>Buy Now</h3>

                        <p>
                            Select Buy Now to add the selected
                            seller product to your cart.
                        </p>

                    </div>


                    <div className="details-step">

                        <span>03</span>

                        <h3>Checkout</h3>

                        <p>
                            Enter your delivery information and
                            review your order details.
                        </p>

                    </div>


                    <div className="details-step">

                        <span>04</span>

                        <h3>Complete Payment</h3>

                        <p>
                            Review the applicable GST and complete
                            your payment securely.
                        </p>

                    </div>

                </div>

            </section>


            {/* =====================================
                CUSTOMER INFORMATION
            ===================================== */}

            <section className="seller-details-disclaimer">

                <span className="disclaimer-icon">ℹ</span>

                <div>

                    <h3>Important Information</h3>

                    <p>
                        This product is listed by an independent seller
                        on the RefurbBharat marketplace. Please review
                        the product images, condition and description
                        carefully before purchasing. Applicable GST
                        will be calculated separately during checkout.
                    </p>

                </div>

            </section>


            {/* BACK TO PRODUCTS */}

            <div className="back-to-seller-products">

                <button onClick={() => navigate("/sell-product")}>
                    ← Back to Seller Products
                </button>

            </div>

        </div>

    );

};

export default SellerProductDetails;
