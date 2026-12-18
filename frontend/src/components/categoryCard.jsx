
import React from "react";
import { Link } from "react-router-dom";

import printerbg from "../assets/Printer.png";
import IPPhonebg from "../assets/IP-Phone.png";
import laptopbg from "../assets/laptop.png";
import headsetbg from "../assets/headset_card.png";
import serverbg from "../assets/server.png";
import speakerbg from "../assets/speaker.png";

import "./style/CategoryCard.css";

const categories = [
  {
    name: "Laptops",
    image: laptopbg,
    link: "/LaptopShop?category=laptops",
  },
  {
    name: "IP Phones",
    image: IPPhonebg,
    link: "/shop?category=ip-phones",
  },
  {
    name: "Printers",
    image: printerbg,
    link: "/shop?category=printers",
  },
  {
    name: "Headsets",
    image: headsetbg,
    link: "/shop?category=headsets",
  },
  {
    name: "Servers",
    image: serverbg,
    link: "/shop?category=servers",
  },
  {
    name: "Speakers",
    image: speakerbg,
    link: "/shop?category=speakers",
  },
];

const CategoryCard = () => {
  return (
    <section className="category-section">

      <h2 className="category-heading">
        Explore Our Categories
      </h2>

      <div className="category-grid">
        {categories.map((category) => (
          <Link
            to={category.link}
            key={category.name}
            className="category-item"
          >
            <div className="category-image-box">
              <img
                src={category.image}
                alt={category.name}
                className="category-image"
              />
            </div>

            <p className="category-name">
              {category.name}
            </p>
          </Link>
        ))}
      </div>

    </section>
  );
};

export default CategoryCard;
