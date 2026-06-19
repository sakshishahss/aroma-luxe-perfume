import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import GlassCard from "../components/GlassCard";
import "../styles/About.css";

function About() {
  return (
    <>
      <Navbar />

      <section className="about">

        <div className="about-heading">
          <p>ABOUT US</p>
          <h1>Crafting Luxury Through Fragrance</h1>
        </div>

        <GlassCard className="about-card">

          <div className="about-content">

            <h2>Our Story</h2>

            <p>
              At Luxe Perfumes, every fragrance is designed to create unforgettable
              memories. We believe perfume is more than a scent—it's an identity.
            </p>

            <p>
              Our collection blends premium ingredients with timeless craftsmanship
              to create luxurious fragrances for every occasion.
            </p>

          </div>

        </GlassCard>

      </section>

      <Footer />
    </>
  );
}

export default About;