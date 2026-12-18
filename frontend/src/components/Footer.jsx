
import React from "react";
import { Link } from "react-router-dom";
import "./style/Footer.css";
import logo from "../assets/logo.png";


const Footer = () => {
  return (
    <footer className="site-footer">
      <div className="footer-container">

        {/* Brand section */}
        <div className="footer-brand">
          <Link to="/" className="footer-logo">
            <img
              src={logo}
              alt="Refurbbharat Logo"
            />
          </Link>

          <p className="footer-description">
            Discover quality-tested refurbished electronics
            at affordable prices. Shop smarter with
            Refurbbharat.
          </p>

          <div className="footer-trust">
            <span>✓ Quality Tested</span>
            <span>✓ Affordable Prices</span>
          </div>
        </div>

        {/* Shop links */}
        <div className="footer-column">
          <h3>Shop</h3>
          <Link to="/laptopshop">Refurbished Laptops</Link>
          <Link to="/shop">Refurbished Headsets</Link>
          <Link to="/printers">Refurbished Printers</Link>
          <Link to="/sell">Sell Your Device</Link>
        </div>

        {/* Customer service */}
        <div className="footer-column">
          <h3>Customer Service</h3>
          <Link to="/track-order">Track Your Order</Link>
          <Link to="/contact">Contact Us</Link>
          {/* <Link to="/shipping-policy">Shipping Policy</Link> */}
          {/* <Link to="/return-policy">Return Policy</Link> */}
        </div>

        {/* Information */}
        <div className="footer-column">
          <h3>Information</h3>
          <Link to="/about">About Us</Link>
          <Link to="/privacy-policy">Privacy Policy</Link>
          <Link to="/terms-and-conditions">
            Terms & Conditions
          </Link>
        </div>

      </div>

      {/* Bottom section */}
      <div className="footer-bottom">
        <p>
          © {new Date().getFullYear()} Refurbbharat.
          All rights reserved.
        </p>

        <p className="footer-bottom-tagline">
          Better choices. Smarter shopping.
        </p>
      </div>
    </footer>
  );
};

export default Footer;