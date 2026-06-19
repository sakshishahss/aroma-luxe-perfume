import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import FeaturedProducts from "../components/FeaturedProducts";
import Footer from "../components/Footer";


function Home() {
  return (
    <>
      <Navbar />

      <main style={{ paddingTop: "120px" }}>
        <Hero />
        <FeaturedProducts />
        <Footer />
      </main>
    </>
  );
}

export default Home;