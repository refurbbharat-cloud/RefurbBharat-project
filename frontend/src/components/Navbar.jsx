
import { useState, useEffect, useRef } from "react";
import { useCart } from "../context/CartContext";
import { useSearchParams, Link, useNavigate } from "react-router-dom";
import logo from "../assets/logo.png";
import { useAuth } from "../context/AuthContext";

import {
  ShoppingCart,
  User,
  ChevronDown,
  Package,
  LogOut,
  Menu,
  X,
  Search,
} from "lucide-react";

import allProducts from "../data";

function Navbar() {
  const [open, setOpen] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSellMenuOpen, setIsSellMenuOpen] = useState(false);

  const { cartCount } = useCart();
  const { user, isAuthenticated, logout } = useAuth();

  const menuRef = useRef(null);
  const searchRef = useRef(null);
  const userMenuRef = useRef(null);

  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();

  const [inputValue, setInputValue] = useState(
    searchParams.get("search") || ""
  );

  const [showSuggestion, setShowSuggestion] = useState(false);

  const categories = [
    "Refurbished Headsets",
    "Refurbished Laptops",
    "Refurbished Printers",
  ];

  const brands = ["Jabra", "Poly", "Sennheiser", "GBH", "Epos"];

  const searchSuggestions = allProducts
    .filter((product) => {
      if (inputValue.trim().length < 2) return false;

      const query = inputValue.toLowerCase().trim();

      return (
        product.name?.toLowerCase().includes(query) ||
        product.brand?.toLowerCase().includes(query) ||
        product.type?.toLowerCase().includes(query) ||
        product.connection?.toLowerCase().includes(query)
      );
    })
    .slice(0, 4);

  // Close menus when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setOpen(false);
      }

      if (searchRef.current && !searchRef.current.contains(event.target)) {
        setShowSuggestion(false);
      }

      if (
        userMenuRef.current &&
        !userMenuRef.current.contains(event.target)
      ) {
        setIsUserMenuOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  // Close mobile menu when a route is selected
  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
    setOpen(false);
    setIsSellMenuOpen(false);
    setIsUserMenuOpen(false);
  };

  const handleSearch = (event) => {
    const value = event.target.value;

    setInputValue(value);
    setShowSuggestion(value.trim().length >= 2);

    const newParams = new URLSearchParams(searchParams);

    if (value.trim() === "") {
      newParams.delete("search");
    } else {
      newParams.set("search", value);
    }

    setSearchParams(newParams);
  };

  const handleSuggestionClick = () => {
    setShowSuggestion(false);
    closeMobileMenu();
  };

  const handleLogout = () => {
    setIsUserMenuOpen(false);
    closeMobileMenu();
    logout();
    navigate("/login");
  };

  return (
    <header className="navbar">

      {/* LOGO */}
      <Link to="/" className="navbar-logo" onClick={closeMobileMenu}>
        <img src={logo} alt="RefurbBharat Logo" />
      </Link>

      {/* DESKTOP AND MOBILE NAVIGATION */}
      <nav
        className={`navbar-links ${
          isMobileMenuOpen ? "mobile-menu-active" : ""
        }`}
      >

        {/* BUY REFURBISHED */}
        <div className="refurbished-menu" ref={menuRef}>
          <button
            type="button"
            className="menu-title"
            onClick={() => {
              setOpen((prev) => !prev);
              setIsSellMenuOpen(false);
            }}
            aria-expanded={open}
          >
            Buy Refurbished Devices
            <ChevronDown
              size={18}
              className={open ? "rotate" : ""}
            />
          </button>

          {open && (
            <div className="dropdown">
              <div className="category-section">
                {categories.map((category) => (
                  <Link
                    to={
                      category === "Refurbished Laptops"
                        ? "/laptopshop"
                        : "/shop"
                    }
                    key={category}
                    onClick={closeMobileMenu}
                  >
                    {category}
                  </Link>
                ))}
              </div>

              <div className="brand-section">
                <h3>Top Brands</h3>

                {brands.map((brand) => (
                  <Link
                    to={`/shop?brand=${encodeURIComponent(brand)}`}
                    key={brand}
                    onClick={closeMobileMenu}
                  >
                    {brand}
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* SELL TO US */}
        <div className="sell-dropdown">
          <button
            type="button"
            className="sell-link"
            onClick={() => {
              setIsSellMenuOpen((prev) => !prev);
              setOpen(false);
            }}
            aria-expanded={isSellMenuOpen}
          >
            Sell to Us
            <ChevronDown
              size={15}
              className={isSellMenuOpen ? "rotate" : ""}
            />
          </button>

          <div
            className={`sell-dropdown-content ${
              isSellMenuOpen ? "sell-menu-active" : ""
            }`}
          >
            <Link to="/sell" onClick={closeMobileMenu}>
              Sell Your Product
            </Link>

            <Link to="/sell-product" onClick={closeMobileMenu}>
              Seller Products
            </Link>
          </div>
        </div>

        {/* TRACK ORDER */}
        {!isAuthenticated && (
          <Link
            to="/track-order"
            className="sell-link"
            onClick={closeMobileMenu}
          >
            Track Order
          </Link>
        )}

      </nav>

      {/* SEARCH */}
      <div className="navbar-search" ref={searchRef}>
        <Search size={17} />

        <input
          type="text"
          placeholder="Search model or brand..."
          value={inputValue}
          onChange={handleSearch}
          onFocus={() => {
            if (inputValue.trim().length >= 2) {
              setShowSuggestion(true);
            }
          }}
        />

        {showSuggestion && searchSuggestions.length > 0 && (
          <div className="search-suggestions">
            {searchSuggestions.map((product) => (
              <Link
                key={product.id}
                to={`/product/${product.id}`}
                className="search-suggestion"
                onClick={handleSuggestionClick}
              >
                <div className="suggestion-image">
                  <img src={product.image} alt={product.name} />
                </div>

                <div className="suggestion-info">
                  <strong>{product.name}</strong>
                  <span>in {product.type || product.brand}</span>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>

      {/* CART */}
      <Link
        to="/cart"
        className="cart-link"
        onClick={closeMobileMenu}
      >
        <ShoppingCart size={22} />
        <span className="cart-count">{cartCount}</span>
      </Link>

      {/* USER MENU */}
      {isAuthenticated ? (
        <div className="navbar-user" ref={userMenuRef}>
          <button
            type="button"
            className="navbar-user-trigger"
            onClick={() => setIsUserMenuOpen((prev) => !prev)}
            aria-expanded={isUserMenuOpen}
            aria-label="Open user menu"
          >
            <User size={20} />

            <span>
              {user?.name?.split(" ")[0] || "Customer"}
            </span>

            <ChevronDown
              size={16}
              className={
                isUserMenuOpen
                  ? "user-chevron rotated"
                  : "user-chevron"
              }
            />
          </button>

          {isUserMenuOpen && (
            <div className="navbar-user-dropdown">
              <div className="dropdown-user-info">
                <strong>{user?.name || "Customer"}</strong>
                <small>{user?.email || ""}</small>
              </div>

              <div className="dropdown-divider" />

              <Link
                to="/my-orders"
                className="dropdown-item"
                onClick={() => {
                  setIsUserMenuOpen(false);
                  closeMobileMenu();
                }}
              >
                <Package size={18} />
                <span>My Orders</span>
              </Link>

              <div className="dropdown-divider" />

              <button
                type="button"
                className="dropdown-item dropdown-logout"
                onClick={handleLogout}
              >
                <LogOut size={18} />
                <span>Logout</span>
              </button>
            </div>
          )}
        </div>
      ) : (
        <div className="navbar-auth">
          <Link
            to="/login"
            className="login-link"
            onClick={closeMobileMenu}
          >
            <User size={22} />
            <span>Login</span>
          </Link>
        </div>
      )}

      {/* MOBILE HAMBURGER BUTTON */}
      <button
        type="button"
        className="mobile-menu-toggle"
        onClick={() => {
          setIsMobileMenuOpen((prev) => !prev);
          setOpen(false);
          setIsSellMenuOpen(false);
        }}
        aria-label={
          isMobileMenuOpen ? "Close navigation menu" : "Open navigation menu"
        }
        aria-expanded={isMobileMenuOpen}
      >
        {isMobileMenuOpen ? (
          <X size={27} />
        ) : (
          <Menu size={27} />
        )}
      </button>

    </header>
  );
}

export default Navbar;
