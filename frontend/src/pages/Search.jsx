import React, { useState } from "react";
import { useSearchParams } from "react-router-dom";
import allProducts  from "../data";
import ProductCard from "../components/ProductCard";
import "../components/style/search.css"


const Search = () => {
  const [searchParams, setSearchParams] = useSearchParams();

  const initialSearch = searchParams.get("q") || "";
  const [search, setSearch] = useState(initialSearch);

  const handleSearch = (event) => {
    event.preventDefault();

    setSearchParams({
      q: search,
    });
  };

  const query = searchParams.get("q") || "";

  const results = allProducts
    .map((product) => {
      const text = `
        ${product.name}
        ${product.brand}
        ${product.type || ""}
        ${product.connection || ""}
      `.toLowerCase();

      const searchText = query.toLowerCase().trim();

      let score = 0;

      if (!searchText) {
        score = 0;
      } else if (product.name.toLowerCase() === searchText) {
        score += 100;
      } else if (product.name.toLowerCase().includes(searchText)) {
        score += 80;
      } else if (product.brand.toLowerCase().includes(searchText)) {
        score += 50;
      } else if (text.includes(searchText)) {
        score += 20;
      }

      return {
        ...product,
        score,
      };
    })
    .filter((product) => product.score > 0)
    .sort((a, b) => b.score - a.score);

  return (
    <div className="search-page">

      <section className="search-hero">
        <h1>Search Refurbai</h1>

        <form onSubmit={handleSearch} className="search-page-form">
          <input
            type="text"
            placeholder="Search products..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />

          <button type="submit">
            Search
          </button>
        </form>
      </section>

      <section className="search-results">

        {query && (
          <h2>
            Search results for "{query}"
          </h2>
        )}

        {query && results.length === 0 && (
          <div className="no-results">
            <h3>No products found</h3>
            <p>
              Try searching for another product, brand or category.
            </p>
          </div>
        )}

        <div className="search-products-grid">
          {results.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
            />
          ))}
        </div>

      </section>
    </div>
  );
};

export default Search;