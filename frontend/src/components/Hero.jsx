
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { useState, useEffect } from "react";

const categories = ["Headsets", "Laptops", "Printers"];

const backgroundImages = {
  Headsets: "/Hero.png",
  Laptops: "/laptop_shop.png",
  Printers: "/printer_hero.png",
};

const Hero = () => {
  const [currentCategory, setCurrentCategory] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentCategory((previous) =>
        (previous + 1) % categories.length
      );
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section
      className="hero"
      style={{
        backgroundImage: `
          linear-gradient(
            90deg,
            rgba(10, 12, 20, 0.90) 0%,
            rgba(10, 12, 20, 0.55) 50%,
            rgba(10, 12, 20, 0.15) 100%
          ),
          url("${backgroundImages[categories[currentCategory]]}")
        `,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        transition: "background-image 0.5s ease-in-out",
      }}
    >
      <div className="hero-content">

        <p className="hero-eyebrow">
          CAN'T AFFORD NEW? NO WORRIES
          <br />
          GET REFURBISHED
        </p>

        <h1>
          Refurbished{" "}
          <span
            key={categories[currentCategory]}
            className="changing-word"
          >
            {categories[currentCategory]},
          </span>
          <br />

          <span className="highlight-text">
            Better Prices.
          </span>
          <br />

          Better Value.
        </h1>

        <p className="hero-description">
          Certified pre-owned GBH, Jabra and HP Poly headsets.
          Every unit is battery-tested, mic-checked, and
          graded before it ships.
        </p>

        <div className="hero-buttons">
          <Link to="/shop" className="hero-primary-button">
            Browse the shop
            <ArrowRight size={18} />
          </Link>

          <Link to="/register" className="hero-secondary-button">
            Create account
          </Link>
        </div>

      </div>
    </section>
  );
};

export default Hero;
