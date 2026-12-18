import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { load } from "@cashfreepayments/cashfree-js";
import "../components/style/Checkout.css";

const Checkout = () => {
  const { cartItems, cartTotal } = useCart();
  

  const [searchParams] = useSearchParams();
  const requestId =  searchParams.get("requestId");

  const [availabilityProduct, setAvailabilityProduct] = useState(null);
  const [loadingProduct, setLoadingProduct] = useState(true);

  useEffect(() => {
    if (!requestId) {
      return;
    }

    const fetchAvailabilityProduct = async () => {
      try {
        const token = localStorage.getItem("token");
        if (!token) {
          console.log("Token not found. Please login to view the product details.");
          throw new Error("Please login to view the product details ")
        }

        const response = await fetch(
          `http://localhost:5000/api/availability/${requestId}`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        const data = await response.json();

        if (!response.ok) {
          console.error("Failed to fetch availability product:", data.message || data.error);
          throw new Error(data.message || data.error || "Failed to fetch availability product");
        }

        setAvailabilityProduct(data.request);
        setLoadingProduct(false);

      }catch (error) {
        console.error("Error fetching availability product:", error);
        alert(error.message || "Failed to fetch availability product. Please try again.");
      } finally {
        setLoadingProduct(false);
      }
      };

    fetchAvailabilityProduct();
  }, [requestId]);


  const [formData, setFormData] = useState({
    email: "",
    firstName: "",
    lastName: "",
    address: "",
    city: "",
    state: "Maharashtra",
    pinCode: "",
    phone: "",
  });

  const [paymentMethod, setPaymentMethod] = useState("cashfree");

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((currentData) => ({
      ...currentData,
      [name]: value,
    }));
  };

  const handlePayment =  async (event) => {
    event.preventDefault();
    
    try {
    const token = localStorage.getItem("token");

    if (!token) {
        throw new Error("Please login before placing an order.");
    }

    const orderData = {
        customer: {
            email: formData.email,
            firstName: formData.firstName,
            lastName: formData.lastName,
            phone: formData.phone,
            address: formData.address,
            city: formData.city,
            state: formData.state,
            pinCode: formData.pinCode,
        },
        products: checkoutProducts.map((item) => ({
            productId: item.id,
            bidId: item.bidId || null,
            name: item.name,
            price: item.price,
            quantity: item.quantity,
            gstRate: item.gstRate,
            isSellerProduct: item.isSellerProduct,
        })),
        totalAmount: finalTotal,
        paymentMethod: paymentMethod,
    };

    if (!gstReady) {
      throw new Error(
        "GST information is missing or invalid. Please refresh your checkout."
      );
    }
    const response = await fetch(
        "http://localhost:5000/api/orders",
        {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${token}`,
            },
            body: JSON.stringify(orderData),
        }
    );

    const data = await response.json();
    console.log("order API Status:", response.status);
    // console.log("Order API response:", data);
    console.log("success:",data.success);
    console.log("success:",data.order);
    console.log("Order creation response:", data);

    if (!response.ok || !data.order) {
        throw new Error(
            data.message ||
            data.error ||
            "Failed to create order."
        );
    }

    const orderNumber = data.order.orderNumber;

    console.log("Order created successfully:", data.order);

    alert("Order created successfully! Order ID: " + orderNumber);

    // Step 2: Create Cashfree payment session
    console.log("🔥 PAYMENT CREATE ROUTE HIT");

    const paymentResponse = await fetch(
        "http://localhost:5000/api/payment/create",
        {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                orderNumber: orderNumber,
                totalAmount: data.order.totalAmount,
                customer: {
                    name: `${formData.firstName} ${formData.lastName}`,
                    email: formData.email,
                    phone: formData.phone,
                },
            }),
        }
    );

    const paymentData = await paymentResponse.json();

    if (!paymentResponse.ok) {
        throw new Error(
            paymentData.error ||
            paymentData.message ||
            "Failed to create Cashfree payment."
        );
    }

    console.log("Cashfree payment created:", paymentData);

    const paymentSessionId = paymentData.paymentSessionId;

    if (!paymentSessionId) {
        throw new Error("Payment Session ID was not received.");
    }

    // Step 3: Open Cashfree checkout
    const cashfree = await load({
        mode: "sandbox",
    });

    await cashfree.checkout({
        paymentSessionId: paymentSessionId,
        redirectTarget: "_self",
    });

} catch (error) {
    console.error("Payment process failed:", error);
    alert(
        error.message ||
        "Payment failed. Please try again."
    );
}
  };

  const checkoutProducts = availabilityProduct
  ? [
      {
        id: availabilityProduct.productId,
        name: availabilityProduct.productName,
        brand: "",
        price: Number(availabilityProduct.productPrice),
        quantity: Number(availabilityProduct.quantity) || 1,
        gstRate: Number(availabilityProduct.gstRate),
        image: "",
      },
    ]
  : cartItems;

  const checkoutTotal = checkoutProducts.reduce(
    (sum, item) =>
      sum + Number(item.price) * Number(item.quantity),
    0
  );

  const shipping = 0;

    const gstBreakdown = checkoutProducts.map((item) => {
    const price = Number(item.price);
    const quantity = Number(item.quantity);
    const gstRate = Number(item.gstRate);

    const valid =
      Number.isFinite(price) &&
      price > 0 &&
      Number.isInteger(quantity) &&
      quantity > 0 &&
      Number.isFinite(gstRate) &&
      gstRate >= 0;

    const taxableAmount = valid ? price * quantity : 0;

    const gstAmount = valid
      ? Number((taxableAmount * gstRate / 100).toFixed(2))
      : 0;

    return {
      ...item,
      gstRate,
      taxableAmount,
      gstAmount,
      valid,
    };
  });

  const gstReady = gstBreakdown.every((item) => item.valid);

  const totalGST = Number(
    gstBreakdown
      .reduce((sum, item) => sum + item.gstAmount, 0)
      .toFixed(2)
  );

  const finalTotal = Number(
    (checkoutTotal + totalGST + shipping).toFixed(2)
  );

  return (
    <main className="checkout-page">

      <form
        className="checkout-container"
        onSubmit={handlePayment}
      >

        <section className="checkout-details">


          <div className="checkout-section">

            <div className="checkout-section-title">
              <h2>Contact</h2>

              <span>
                Already have an account?
                <Link to="/login"> Sign in</Link>
              </span>
            </div>

            <input
              type="email"
              name="email"
              placeholder="Email"
              value={formData.email}
              onChange={handleChange}
              required
            />

            <label className="checkout-checkbox">
              <input type="checkbox" defaultChecked />
              <span>
                Please send me order updates via Email and WhatsApp
                messages
              </span>
            </label>

          </div>


          {/* DELIVERY */}

          <div className="checkout-section">

            <h2>Delivery</h2>

            <select
              className="full-input"
              defaultValue="India"
            >
              <option value="India">Country / Region — India</option>
            </select>


            <div className="checkout-row">

              <input
                type="text"
                name="firstName"
                placeholder="First name"
                value={formData.firstName}
                onChange={handleChange}
                required
              />

              <input
                type="text"
                name="lastName"
                placeholder="Last name"
                value={formData.lastName}
                onChange={handleChange}
                required
              />

            </div>


            <input
              type="text"
              name="address"
              placeholder="Address"
              value={formData.address}
              onChange={handleChange}
              required
            />


            <div className="checkout-row checkout-three">

              <input
                type="text"
                name="city"
                placeholder="City"
                value={formData.city}
                onChange={handleChange}
                required
              />

              <select
                name="state"
                value={formData.state}
                onChange={handleChange}
              >
                <option value="Maharashtra">
                  Maharashtra
                </option>

                <option value="Gujarat">
                  Gujarat
                </option>

                <option value="Karnataka">
                  Karnataka
                </option>

                <option value="Delhi">
                  Delhi
                </option>

                <option value="Other">
                  Other
                </option>
              </select>

              <input
                type="text"
                name="pinCode"
                placeholder="PIN code"
                value={formData.pinCode}
                onChange={handleChange}
                required
              />

            </div>


            <input
              type="tel"
              name="phone"
              placeholder="Phone"
              value={formData.phone}
              onChange={handleChange}
              required
            />

          </div>


          {/* SHIPPING METHOD */}

          <div className="checkout-section">

            <h2>Shipping method</h2>

            <div className="shipping-method">
              <span>Standard Delivery</span>
              <strong>FREE</strong>
            </div>

          </div>


          {/* PAYMENT */}

          <div className="checkout-section">

            <div className="payment-heading">
              <h2>Payment</h2>

              <p>
                All transactions are secure and encrypted.
              </p>
            </div>


    


            {/* CASHFREE */}

            <label
              className={`payment-option ${
                paymentMethod === "cashfree"
                  ? "selected"
                  : ""
              }`}
            >

              <input
                type="radio"
                name="payment"
                value="cashfree"
                checked={paymentMethod === "cashfree"}
                onChange={(event) =>
                  setPaymentMethod(event.target.value)
                }
              />

              <div>
                <strong>Cashfree Payments</strong>

                <span>
                  UPI, Cards & Net Banking
                </span>
              </div>

            </label>

          </div>



          {/* PAY BUTTON */}

          <button
            type="submit"
            className="checkout-pay-button"
            // onClick= {handlePayment}
          >
            Pay now
          </button>

        </section>


        {/* =================================
            RIGHT SIDE — ORDER SUMMARY
        ================================= */}

        <aside className="checkout-summary">

          <div className="checkout-summary-inner">

            <h2>Your order</h2>

            <div className="checkout-products">

              {checkoutProducts.map((item) => (
                <div
                  className="checkout-product"
                  key={`${item.isSellerProduct ? "seller" : "regular"}-${item.id}`}
                >

                  <div className="checkout-product-image">

                    <img
                      src={item.images || item.images?.[0]}
                      alt={item.name}
                    />

                    <span>
                      {item.quantity}
                    </span>

                  </div>

                  <div className="checkout-product-info">

                    <strong>
                      {item.name}
                    </strong>

                    <span>
                      {item.brand}
                    </span>

                  </div>

                  <strong>
                    ₹
                    {(
                      Number(item.price) *
                      item.quantity
                    ).toLocaleString("en-IN")}
                  </strong>

                </div>
              ))}

            </div>



            {/* TOTALS */}

            <div className="checkout-totals">

              <div>
                <span>Subtotal</span>

                <strong>
                  ₹{checkoutTotal.toLocaleString("en-IN")}
                </strong>
              </div>

              <div>
                <span>GST</span>
                <strong>
                  ₹{totalGST.toLocaleString("en-IN")}
                </strong>
              </div>

              <div>
                <span>Shipping</span>

                <span>
                  FREE
                </span>
              </div>

              <div className="checkout-total">

                <strong>Total</strong>

                <strong>
                  INR ₹{finalTotal.toLocaleString("en-IN")}
                </strong>

              </div>

            </div>

          </div>

        </aside>

      </form>

    </main>
  );
};

export default Checkout;