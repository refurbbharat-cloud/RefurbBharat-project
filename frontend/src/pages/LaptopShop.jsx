import React from "react";
import LaptopCard from "../components/LaptopCard";
import allProducts from "../data/laptops";
import "../components/style/LaptopShop.css"
import Footer from "../components/Footer";

const LaptopShop = () => {
  return (
    <div className="laptop-shop-page">

      <section className="laptop-shop-hero">
        <div className="laptop-shop-hero-content">
          <p className="laptop-shop-label">
            REFURBAI LAPTOPS
          </p>

          <h1>
            Certified Refurbished
            <span> Laptops</span>
          </h1>

          <p>
            Quality-tested laptops for work, study and everyday performance.
          </p>
        </div>
      </section>

      <section className="laptop-products-section">

        <div className="laptop-shop-header">
          <div>
            <p className="section-label">OUR LAPTOPS</p>
            <h2>Choose Your Laptop</h2>
          </div>

        </div>

        <div className="laptop-products-grid">
          {allProducts
            .filter((product) => product.category === "laptops")
            .map((product) =>(
              <LaptopCard
                key={product.id}
                product ={product}
                />
            ))
          }
        </div>
      </section>
      <Footer/>
    </div>
  );
};

export default LaptopShop;