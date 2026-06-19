import { useCart } from "../context/CartContext";
import Navbar from "../components/Navbar";
import "../styles/Cart.css";

function Cart() {
  const {
    cartItems,
    increaseQuantity,
    decreaseQuantity,
    removeItem,
    totalPrice,
  } = useCart();

  if (cartItems.length === 0) {
    return (
      <>
        <Navbar />

        <div className="empty-cart">
          <h1>Your Cart is Empty 🛒</h1>
          <p>Add some luxury perfumes to your collection.</p>
        </div>
      </>
    );
  }

  return (
    <>
      <Navbar />

      <section className="cart-page">
        <h1>Shopping Cart</h1>

        {cartItems.map((item) => (
          <div className="cart-item" key={item.id}>

            <img src={item.image} alt={item.name} />

            <div className="cart-info">
              <h2>{item.name}</h2>
              <p>₹{item.price}</p>
            </div>

            <div className="quantity">

              <button
                onClick={() => decreaseQuantity(item.id)}
              >
                -
              </button>

              <span>{item.quantity}</span>

              <button
                onClick={() => increaseQuantity(item.id)}
              >
                +
              </button>

            </div>

            <button
              className="remove-btn"
              onClick={() => removeItem(item.id)}
            >
              Remove
            </button>

          </div>
        ))}

        <div className="cart-total">
          <h2>Total : ₹{totalPrice}</h2>

          <button>
            Checkout
          </button>
        </div>

      </section>
    </>
  );
}

export default Cart;