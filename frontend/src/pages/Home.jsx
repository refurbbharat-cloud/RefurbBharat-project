import allProducts from "../data";
import ProductSection from "../components/ProductSection";
import Hero from "../components/Hero";
import SpecialOfferPopup from "../components/specialOfferPopup";
import CategoryCard from "../components/categoryCard";
import WhoWeAre from "../components/WhoWeAre";
import LaptopCard from "../components/LaptopCard";
import laptop from "../data/laptops";
import Footer from "../components/Footer";
import "../components/style/home.css";


const Home = () => {

    const jabraProducts = allProducts.filter(
        (product) => product.brand === "Jabra"
    ).slice(0, 15);

    const polyProducts = allProducts.filter(
        (Product) => Product.brand ==="HP Poly"

    ).slice(0, 15);

    const sennheiserProducts = allProducts.filter(
        (Product) => Product.brand === "Sennheiser"
    ).slice(0, 15);

    const GbhProducts = allProducts.filter(
        (Product) => Product.brand === "GBH"
    ).slice(0, 15);
    
    
    return (
    <main className="home-page">

        <Hero />

        <SpecialOfferPopup />

        <section className="home-intro-section">
        <WhoWeAre />
        </section>

        <section className="home-category-section">
        <CategoryCard />
        </section>

        <div className="home-brand-sections">

        <section className="home-brand-section">
            <ProductSection
            title="Jabra Headsets"
            products={jabraProducts}
            viewAllLink="/shop?brand=Jabra"
            />
        </section>

        <section className="home-brand-section">
            <ProductSection
            title="HP Poly/Plantronics Headsets"
            products={polyProducts}
            viewAllLink="/shop?brand=HP Poly"
            />
        </section>

        <section className="home-brand-section">
            <ProductSection
            title="Sennheiser Headsets"
            products={sennheiserProducts}
            viewAllLink="/shop?brand=Sennheiser"
            />
        </section>

        <section className="home-brand-section">
            <ProductSection
            title="GBH Products"
            products={GbhProducts}
            viewAllLink="/shop?brand=GBH"
            />
        </section>

        </div>

        <Footer />

    </main>
    );
};


export default Home;