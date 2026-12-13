import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import CartItem from "../components/CartItem";

function CartPage() {
  const { cart, totalItems, totalPrice, clearCart } = useCart();

  if (cart.length === 0) {
    return (
      <div className="container">
        <h1>Your Cart</h1>
        <p>Your cart is empty.</p>
        <Link to="/">Go to Home</Link>
      </div>
    );
  }

  return (
    <div className="container">
      <h1>Your Cart</h1>

      {cart.map((item) => (
        <CartItem key={item.id} item={item} />
      ))}

      <div className="summary">
        <p>Total Items: {totalItems}</p>
        <h2>Total: Rs {totalPrice}</h2>
        <button onClick={clearCart}>Clear Cart</button>
      </div>
    </div>
  );
}

export default CartPage;
