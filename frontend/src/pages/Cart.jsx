
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

const Cart = () => {
    const {
        cartItems,
        cartTotal,
        increaseQuantity,
        decreaseQuantity,
        removeFromCart,
    } = useCart();

    if (cartItems.length === 0) {
        return (
            <main className="cart-page">
                <div className="empty-cart">
                    <h1>Your cart is empty</h1>

                    <p>
                        Add some refurbished devices to your cart.
                    </p>

                    <Link to="/shop">
                        Continue Shopping
                    </Link>
                </div>
            </main>
        );
    }

    return (
        <main className="cart-page">

            <div className="cart-header">
                <div>
                    <span className="cart-eyebrow">
                        REFURB BHARAT CART
                    </span>

                    <h1>Your Cart</h1>

                    <p>
                        Review your selected refurbished devices.
                    </p>
                </div>
            </div>

            <section className="cart-layout">

                <div className="cart-items">

                    {cartItems.map((item) => (

                        <article
                            className="cart-item"
                            key={
                                item.bidId
                                    ? `bid-${item.bidId}`
                                    : `${item.isSellerProduct ? "seller" : "regular"}-${item.id}`
                            }
                        >

                            <div className="cart-item-image">
                                <img
                                    src={item.image || item.images?.[0]}
                                    alt={item.name}
                                />
                            </div>

                            <div className="cart-item-info">

                                <span>
                                    {item.brand}
                                </span>

                                <h2>
                                    {item.name}
                                </h2>

                                <p>
                                    {item.productType || item.type}
                                </p>

                                {item.isSellerProduct && (
                                    <span className="seller-product-label">
                                        Third-Party Seller Product
                                    </span>
                                )}

                                {item.bidId && (
                                    <span className="seller-product-label">
                                        Accepted Bid
                                    </span>
                                )}

                                <div className="cart-item-price">
                                    ₹{Number(item.price).toLocaleString("en-IN")}
                                </div>

                            </div>

                            <div className="cart-item-controls">

                                <div className="quantity-control">

                                    <button
                                        onClick={() => decreaseQuantity(item)}
                                    >
                                        −
                                    </button>

                                    <span>
                                        {item.quantity}
                                    </span>

                                    <button
                                        onClick={() => increaseQuantity(item)}
                                    >
                                        +
                                    </button>

                                </div>

                                <button
                                    className="remove-item"
                                    onClick={() => removeFromCart(item)}
                                >
                                    Remove
                                </button>

                            </div>

                        </article>

                    ))}

                </div>

                <aside className="cart-summary">

                    <h2>Order Summary</h2>

                    <div className="summary-row">
                        <span>Subtotal</span>

                        <strong>
                            ₹{Number(cartTotal).toLocaleString("en-IN")}
                        </strong>
                    </div>

                    <div className="summary-row">
                        <span>Shipping</span>

                        <strong>Free</strong>
                    </div>

                    <div className="summary-divider"></div>

                    <div className="summary-total">
                        <span>Total</span>

                        <strong>
                            ₹{Number(cartTotal).toLocaleString("en-IN")}
                        </strong>
                    </div>

                    <Link
                        to="/checkout"
                        className="checkout-button"
                    >
                        Proceed to Checkout
                    </Link>

                    <Link
                        to="/shop"
                        className="continue-shopping"
                    >
                        Continue Shopping
                    </Link>

                </aside>

            </section>

        </main>
    );
};

export default Cart;
