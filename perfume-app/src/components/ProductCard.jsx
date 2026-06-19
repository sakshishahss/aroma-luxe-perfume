import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import GlassCard from "./GlassCard";
import "../styles/ProductCard.css";

function ProductCard({ id, image, name, price }) {
  return (
    <motion.div
  whileHover={{
    y: -15,
    scale: 1.03
  }}
  transition={{
    type: "spring",
    stiffness: 300
  }}
>
    <GlassCard className="product-card">

      <img
        src={image}
        alt={name}
        className="product-image"
      />

      <h3>{name}</h3>

      <p className="product-type">
        Eau De Parfum
      </p>

      <div className="rating">
        ⭐⭐⭐⭐⭐
      </div>

      <h4>₹{price}</h4>

      <Link to={`/product/${id}`}>
        <button className="view-btn">
          View Details
        </button>
      </Link>

    </GlassCard>
    </motion.div>
  );
}

export default ProductCard;