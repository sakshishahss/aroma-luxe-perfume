import perfumes from "../data/perfumes";
import ProductCard from "./ProductCard";
import "../styles/FeaturedProducts.css";
import { motion } from "framer-motion";

function FeaturedProducts() {
  return (
    <motion.section
  className="featured"
  initial={{ opacity: 0, y: 100 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true }}
  transition={{ duration: 0.8 }}
>
    <section className="featured">

      <span className="section-badge">
        ✨ Featured Collection
      </span>

      <h2>
        Luxury Fragrances
      </h2>

      <p>
        Crafted with elegance and designed to leave a lasting impression.
      </p>

      <div className="products-grid">

        {perfumes.map((perfume) => (

          <ProductCard
            key={perfume.id}
            id={perfume.id}
            image={perfume.image}
            name={perfume.name}
            price={perfume.price}
          />

        ))}

      </div>

    </section>
    </motion.section>
  );
}

export default FeaturedProducts;