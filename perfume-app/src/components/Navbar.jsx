import { Link, NavLink } from "react-router-dom";
import { useCart } from "../context/CartContext";
import "../styles/Navbar.css";

function Navbar() {
  const { cartItems } = useCart();

  return (
    <header className="navbar">

      <div className="logo">
        Aroma <span>Luxe</span>
      </div>

      <nav>
        <ul className="nav-links">
          <li><NavLink to="/">Home</NavLink></li>
          <li><NavLink to="/shop">Shop</NavLink></li>
          <li><NavLink to="/about">About</NavLink></li>
          <li><NavLink to="/contact">Contact</NavLink></li>
        </ul>
      </nav>

      <Link to="/cart" className="cart-btn">
        🛒
        <span className="cart-count">
          {cartItems.length}
        </span>
      </Link>

    </header>
  );
}

export default Navbar;