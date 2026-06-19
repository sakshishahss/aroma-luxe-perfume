import { useParams } from "react-router-dom";
import { useCart } from "../context/CartContext";
import perfumes from "../data/perfumes";
import Navbar from "../components/Navbar";
import "../styles/ProductDetails.css";

function ProductDetails() {
  const { id } = useParams();
  const { addToCart } = useCart();

  const perfume = perfumes.find((item) => item.id === Number(id));

  if (!perfume) {
    return <h1>Product Not Found</h1>;
  }

  return (
    <>
      <Navbar />

      <section className="product-details">

        <div className="product-image">
          <img src={perfume.image} alt={perfume.name} />
        </div>

        <div className="product-info">

          <span className="category">
            {perfume.category}
          </span>

          <h1>{perfume.name}</h1>

          <div className="rating">
            ⭐ {perfume.rating}
          </div>

          <h2>₹{perfume.price}</h2>

          <p>{perfume.description}</p>

          <div className="notes">

            <h3>Top Notes</h3>

            <ul>
              {perfume.topNotes.map((note) => (
                <li key={note}>{note}</li>
              ))}
            </ul>

            <h3>Heart Notes</h3>

            <ul>
              {perfume.heartNotes.map((note) => (
                <li key={note}>{note}</li>
              ))}
            </ul>

            <h3>Base Notes</h3>

            <ul>
              {perfume.baseNotes.map((note) => (
                <li key={note}>{note}</li>
              ))}
            </ul>

          </div>

          <button 
           className="add-cart-btn"
            onClick={() => addToCart(perfume)}
           >
            Add To Cart
          </button>

        </div>

      </section>
    </>
  );
}

export default ProductDetails;