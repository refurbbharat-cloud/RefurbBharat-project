import ProductCard from "./ProductCard";
import "./style/productSection.css";

const ProductSection = ({ title, products, viewAllLink }) => {
    return (
        <section className="home-product-section">
        <div className="section-header">

            <h2>
            {title}
            </h2>

            <a href={viewAllLink}>
            View All
            </a>

        </div>


        <div className="home-product-grid">

            {products.map((product) => (

            <ProductCard
                key={product.id}
                product={product}
            />

            ))}

        </div>

        </section>

    );

};


export default ProductSection;
