import React from "react";
import "../components/style/about.css";
import laptopbg from "../assets/laptop.png";
import headsetbg from "../assets/headset_card.png"; 
import printerbg from "../assets/Printer.png";
import IPPhonebg from "../assets/IP-Phone.png";


const About = () => {
  return (
    <div className="about-page">

      {/* =========================
          HERO SECTION
      ========================= */}
      <section className="about-hero">
        <div className="about-hero-content">
          <span className="about-badge">ABOUT REFURBBHARAT</span>

          <h1>
            Smart Technology.
            <span> Better Value.</span>
          </h1>

          <p>
            RefurbBharat makes quality refurbished electronics more
            accessible, reliable, and affordable for everyone.
          </p>

          <div className="about-hero-buttons">
            <a href="/shop" className="about-primary-btn">
              Explore Products
              <span>→</span>
            </a>

            <a href="/sell" className="about-secondary-btn">
              Sell Your Device
            </a>
          </div>
        </div>

        <div className="about-hero-visual">
          <div className="hero-circle"></div>

          <div className="hero-device laptop-device">
            💻
          </div>

          <div className="hero-device headset-device">
            🎧
          </div>

          <div className="hero-floating-card">
            <strong>Quality Checked</strong>
            <span>Tested & Verified</span>
          </div>
        </div>
      </section>


      {/* =========================
          WHO WE ARE
      ========================= */}
      <section className="about-intro">

        <div className="about-intro-image">
          <div className="intro-image-box">
            <span>♻</span>
            <h3>Technology<br />Reimagined</h3>
          </div>
        </div>

        <div className="about-intro-content">

          <span className="about-section-label">
            WHO WE ARE
          </span>

          <h2>
            Giving Technology
            <span> A Second Life</span>
          </h2>

          <p>
            RefurbBharat is a refurbished electronics platform focused on
            providing reliable technology at better prices.
          </p>

          <p>
            From laptops and headsets to printers and other business
            electronics, we carefully select, inspect, test, and prepare
            products before they reach our customers.
          </p>

          <p>
            Our goal is simple — make good technology affordable while
            reducing unnecessary electronic waste.
          </p>

        </div>

      </section>


      {/* =========================
          MISSION
      ========================= */}
      <section className="about-mission">

        <div className="mission-content">

          <span className="about-section-label">
            OUR MISSION
          </span>

          <h2>
            Better Technology.
            <br />
            Better Prices.
            <br />
            Better Future.
          </h2>

          <p>
            We believe refurbished technology should not mean compromising
            on quality. Our mission is to make dependable electronics
            accessible to more people without the premium price tag of
            brand-new products.
          </p>

        </div>

        <div className="mission-stats">

          <div className="mission-stat">
            <strong>01</strong>
            <span>Quality First</span>
            <p>
              Every product goes through a careful inspection and testing
              process.
            </p>
          </div>

          <div className="mission-stat">
            <strong>02</strong>
            <span>Better Value</span>
            <p>
              Get reliable technology at prices that make sense.
            </p>
          </div>

          <div className="mission-stat">
            <strong>03</strong>
            <span>Less Waste</span>
            <p>
              Extending product life helps reduce electronic waste.
            </p>
          </div>

        </div>

      </section>


      {/* =========================
          WHY REFURBBHARAT
      ========================= */}
      <section className="about-why">

        <div className="about-section-heading">
          <span className="about-section-label">
            WHY REFURBBHARAT
          </span>

          <h2>
            More Than Just
            <span> Refurbished</span>
          </h2>

          <p>
            We focus on quality, transparency, and value at every step.
          </p>
        </div>


        <div className="why-grid">

          <div className="why-card">
            <div className="why-icon">✓</div>

            <h3>Quality Checked</h3>

            <p>
              Products are inspected and tested before being listed for
              customers.
            </p>
          </div>


          <div className="why-card">
            <div className="why-icon">₹</div>

            <h3>Affordable Prices</h3>

            <p>
              Get dependable technology without paying the full price of
              a new product.
            </p>
          </div>


          <div className="why-card">
            <div className="why-icon">♻</div>

            <h3>Sustainable Choice</h3>

            <p>
              Reusing electronics helps extend product life and reduce
              unnecessary e-waste.
            </p>
          </div>


          <div className="why-card">
            <div className="why-icon">🛡</div>

            <h3>Transparent Experience</h3>

            <p>
              We aim to provide clear product information so customers
              can shop with confidence.
            </p>
          </div>

        </div>

      </section>


      {/* =========================
          OUR PRODUCTS
      ========================= */}
      <section className="about-products">

        <div className="about-section-heading">

          <span className="about-section-label">
            WHAT WE OFFER
          </span>

          <h2>
            Technology For
            <span> Every Need</span>
          </h2>

        </div>


        <div className="product-category-grid">

          <a href="/LaptopShop" className="category-card laptop-card">
            <div className="category-overlay">
              <img src={laptopbg} alt="Laptop" />
            </div>

            <div className="category-content">
              {/* <span>01</span> */}
              {/* <h3>Laptops</h3>
              <p>
                Business & everyday computing
              </p> */}
              <strong>Explore →</strong>
            </div>
          </a>


          <a href="/shop?category=headsets" className="category-card headset-card">
            <div className="category-overlay">
              <img src={headsetbg} alt="Headset" />
            </div>

            <div className="category-content">
              <strong>Explore →</strong>
            </div>
          </a>


          <a href="/shop?category=printers" className="category-card printer-card">
            <div className="category-overlay">
              <img src={printerbg} alt="Printer" />
            </div>

            <div className="category-content">
              <strong>Explore →</strong>
            </div>
          </a>


          <a href="/shop?category=ip-phones" className="category-card phone-card">
            <div className="category-overlay">
              <img src={IPPhonebg} alt="IP Phone" />
            </div>

            <div className="category-content">
              <strong>Explore →</strong>
            </div>
          </a>

        </div>

      </section>


      {/* =========================
          PROCESS
      ========================= */}
      <section className="about-process">

        <div className="about-section-heading">

          <span className="about-section-label">
            OUR PROCESS
          </span>

          <h2>
            From Used To
            <span> Ready To Use</span>
          </h2>

          <p>
            Every refurbished product goes through a structured process
            before it reaches you.
          </p>

        </div>


        <div className="process-timeline">

          <div className="process-step">
            <div className="process-number">01</div>

            <h3>Inspect</h3>

            <p>
              We examine the physical condition and components of the
              device.
            </p>
          </div>


          <div className="process-line"></div>


          <div className="process-step">
            <div className="process-number">02</div>

            <h3>Test</h3>

            <p>
              Important hardware and functionality are checked to ensure
              proper operation.
            </p>
          </div>


          <div className="process-line"></div>


          <div className="process-step">
            <div className="process-number">03</div>

            <h3>Refurbish</h3>

            <p>
              Products are cleaned, prepared, and restored where required.
            </p>
          </div>


          <div className="process-line"></div>


          <div className="process-step">
            <div className="process-number">04</div>

            <h3>Quality Check</h3>

            <p>
              Final checks are completed before the product is made
              available.
            </p>
          </div>

        </div>

      </section>


      {/* =========================
          SUSTAINABILITY
      ========================= */}
      <section className="about-sustainability">

        <div className="sustainability-content">

          <span className="about-section-label">
            A SMARTER CHOICE
          </span>

          <h2>
            Give Technology
            <br />
            <span>Another Chance.</span>
          </h2>

          <p>
            Every device that gets a second life is one less device
            unnecessarily heading toward electronic waste.
          </p>

          <p>
            By choosing refurbished technology, customers can save money
            while making a more responsible technology choice.
          </p>

          <a href="/shop" className="about-primary-btn">
            Shop Refurbished
            <span>→</span>
          </a>

        </div>

        <div className="sustainability-visual">
          <div className="eco-circle">
            ♻
          </div>
        </div>

      </section>


      {/* =========================
          FINAL CTA
      ========================= */}
      <section className="about-cta">

        <div className="cta-content">

          <span>READY TO MAKE A SMARTER CHOICE?</span>

          <h2>
            Find Technology
            <br />
            That Works For You.
          </h2>

          <p>
            Explore our range of refurbished electronics and discover
            better value without compromising on quality.
          </p>

          <a href="/shop" className="about-cta-button">
            Start Shopping
            <span>→</span>
          </a>

        </div>

      </section>

    </div>
  );
};

export default About;