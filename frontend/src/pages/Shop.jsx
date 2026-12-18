import { useSearchParams } from "react-router-dom";
import ProductCard from "../components/ProductCard";
import allProducts from "../data";
import "../components/style/shop.css"

const Shop = () => {
    const [searchParams, setSearchParams] = useSearchParams();
    const selectedBrand = searchParams.get("brand");
    const searchQuery = searchParams.get("search") || "";

const filteredProducts = allProducts
    .filter((product) => {
        if (!selectedBrand) {
        return true;
        }
        return product.brand === selectedBrand;
    })
    .map((product) => {

        if (!searchQuery) {
        return {
            product,
            score: 0,
        };
        }


        const query = searchQuery
        .toLowerCase()
        .trim();


        const queryWords = query
        .split(/\s+/)
        .filter(Boolean);


        const name = product.name.toLowerCase();

        const brand = product.brand.toLowerCase();

        const type = product.type.toLowerCase();

        const connection = product.connection.toLowerCase();


        let score = 0;


        if (name === query) {
        score += 1000;
        }


        queryWords.forEach((word) => {

        if (name.includes(word)) {
            score += 100;
        }

        });

        queryWords.forEach((word) => {

        if (brand.includes(word)) {
            score += 50;
        }

        });


        queryWords.forEach((word) => {

        if (type.includes(word)) {
            score += 30;
        }

        });


        /* ================================
        CONNECTION MATCH
        ================================= */

        queryWords.forEach((word) => {

        if (connection.includes(word)) {
            score += 20;
        }

        });


        return {
        product,
        score,
        };

    })
    .filter((item) => {

        if (!searchQuery) {
        return true;
        }

        return item.score > 0;

    })

    .sort((a, b) => b.score - a.score)

    .map((item) => item.product);
    return (

        <main className="shop-page">
            <section className="shop-header">
                <div className="shop-header-left">
                    <span className="shop-eyebrow">REFURBISHED COLLECTION</span>

                    <h1>Refurbish Devices</h1>

                    <p>
                        Explore our collection of certified
                        pre-owned enterprise headsets.
                    </p>
                </div>
            </section>


            {/* Products */}

            <section className="product-grid">

                {filteredProducts.map((product) => (

                    <ProductCard
                        key={product.id}
                        product={product}
                    />

                ))}

            </section>

        </main>

    );
};

export default Shop;