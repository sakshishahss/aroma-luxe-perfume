import { useState } from "react";

import Navbar from "../components/Navbar";
import SearchBar from "../components/SearchBar";
import CategoryFilter from "../components/CategoryFilter";
import SortDropdown from "../components/SortDropdown";
import ProductGrid from "../components/ProductGrid";

import perfumes from "../data/perfumes";

import "../styles/Shop.css";

function Shop() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [sort, setSort] = useState("");

  let filtered = perfumes.filter((item) => {
    const matchesSearch = item.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesCategory =
      category === "All" || item.category === category;

    return matchesSearch && matchesCategory;
  });

  if (sort === "low") {
    filtered.sort((a, b) => a.price - b.price);
  }

  if (sort === "high") {
    filtered.sort((a, b) => b.price - a.price);
  }

  return (
    <>
      <Navbar />

      <section className="shop-page">

        <h1>Luxury Collection</h1>

        <div className="shop-controls">
          <SearchBar
            search={search}
            setSearch={setSearch}
          />

          <SortDropdown
            sort={sort}
            setSort={setSort}
          />
        </div>

        <CategoryFilter
          category={category}
          setCategory={setCategory}
        />

        <ProductGrid perfumes={filtered} />

      </section>
    </>
  );
}

export default Shop;