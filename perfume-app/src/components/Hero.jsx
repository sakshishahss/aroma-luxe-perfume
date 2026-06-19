import perfume1 from "../assets/perfume1.jpg";
import GlassCard from "./GlassCard";
import "../styles/Hero.css";
import { motion } from "framer-motion";

function Hero() {
  return (
    <section className="hero">

      {/* Background Glow */}
      <div className="circle1"></div>
      <div className="circle2"></div>

      {/* Left Side */}
      <div className="hero-left">
        <motion.div
  className="hero-left"
  initial={{ opacity: 0, x: -80 }}
  animate={{ opacity: 1, x: 0 }}
  transition={{ duration: 0.8 }}
>
        <GlassCard className="hero-card">

          <span className="badge">
            ✨ Luxury Fragrance Collection
          </span>

          <h1>
            Discover Your <br />
            <span>Signature Scent</span>
          </h1>

          <p>
            Experience timeless elegance with handcrafted fragrances
            that inspire confidence and leave a lasting impression.
          </p>

          <div className="hero-buttons">
            <button className="primary-btn">
              <motion.button
  className="primary-btn"
  whileHover={{ scale: 1.05 }}
  whileTap={{ scale: 0.95 }}
>
              Shop Now
              </motion.button>
            </button>

            <button className="secondary-btn">
              <motion.button
  className="primary-btn"
  whileHover={{ scale: 1.05 }}
  whileTap={{ scale: 0.95 }}
>
              Explore Collection
              </motion.button>
            </button>
          </div>

        </GlassCard>
        </motion.div>
      </div>

      {/* Right Side */}

      <div className="hero-right">
        <motion.div
  className="hero-right"
  initial={{ opacity: 0, x: 80 }}
  animate={{ opacity: 1, x: 0 }}
  transition={{ duration: 0.8, delay: 0.2 }}
>
        <img src={perfume1} alt="Perfume" />
        </motion.div>
      </div>

    </section>
  );
}

export default Hero;