import { useState } from "react";
import { X, Check, ShoppingCart } from "lucide-react";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";


import allProducts from "../data";


const SpecialOfferPopup = () => {

  const [isOpen, setIsOpen] = useState(true);

    const { addToCart } = useCart();

  // Find Evolve 20 from your existing product data

  const product = allProducts.find(
    (item) => item.id === "jabra-evolve-20"
  );


  // If product doesn't exist, don't show popup

  if (!product) {
    return null;
  }


  // Calculate discount

  const discount = Math.round(
    ((Number(product.originalPrice) - Number(product.price)) /
      Number(product.originalPrice)) *
      100
  );


  if (!isOpen) {
    return null;
  }


  return (

    <div className="offer-overlay">

      <div className="offer-popup">


        <button
          className="offer-close"
          onClick={() => setIsOpen(false)}
        >

          <X size={22} />

        </button>

        <div className="offer-product">

          <div className="offer-badge">
            SPECIAL
            <br />
            OFFER
          </div>


          <img
            src={product.images?.[0] || "/images/placeholder.png"}
            alt={product.name}
            className="offer-product-image"
          />


          <div className="offer-benefits">

            <span>
              ✓ Certified Refurbished
            </span>

            <span>
              ✓ Tested & Inspected
            </span>

            <span>
              ✓ Quality Checked
            </span>

            <span>
              ✓ Easy Returns
            </span>

          </div>

        </div>



        {/* =================================
            RIGHT SIDE
        ================================= */}

        <div className="offer-content">


          <span className="offer-brand">
            {product.brand}
          </span>


          <h2>
            Jabra {product.name}
          </h2>


          <p className="offer-subtitle">
            Professional Headset for Work & Calls
          </p>


          <p className="offer-label">
            Limited Time Special Offer
          </p>



          <div className="offer-price">

            <strong>
              ₹{Number(product.refurbishedPrice).toLocaleString("en-IN")}
            </strong>

            <del>
              ₹{Number(product.refurbishedOriginalPrice).toLocaleString("en-IN")}
            </del>

          </div>



          {/* <div className="offer-saving">

            You Save ₹
            {(
              Number(product.originalPrice) -
              Number(product.price)
            ).toLocaleString("en-IN")}

            {" "}({discount}% OFF)

          </div> */}



          <div className="offer-features">

            <p>
              <Check size={18} />
              Crystal clear calls
            </p>

            <p>
              <Check size={18} />
              Lightweight & comfortable
            </p>

            <p>
              <Check size={18} />
              Plug & play USB connectivity
            </p>

            <p>
              <Check size={18} />
              Perfect for meetings & office use
            </p>

          </div>


          {/* =================================
              ACTIONS
          ================================= */}

          <div className="offer-actions">

            <Link
              to={`/product/${product.id}`}
              className="offer-shop-button"
              onClick={() => setIsOpen(false)}
            >

              <ShoppingCart size={18} />

              Shop Now

            </Link>


             {/* <button
              className="offer-wishlist"
              onClick={() => addToCart(product)}
            >

              Add to Cart

            </button>  */}

          </div>


          <p className="offer-warranty">
            ✓ Certified refurbished &nbsp; | &nbsp;
            Tested & inspected
          </p>


        </div>

      </div>

    </div>

  );

};


export default SpecialOfferPopup;