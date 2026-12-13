import { useCart } from "../context/CartContext";

function CartItem({ item }) {
  const { updateQuantity, removeFromCart } = useCart();

  return (
    <div className="cart-item">
      <img src={item.image} alt={item.name} />
      <div className="cart-name">
        <h4>{item.name}</h4>
        <p>Rs {item.price}</p>
      </div>
      <div className="quantity">
        <button
          disabled={item.quantity === 1}
          onClick={() => updateQuantity(item.id, item.quantity - 1)}
        >
          -
        </button>
        <span>{item.quantity}</span>
        <button onClick={() => updateQuantity(item.id, item.quantity + 1)}>+</button>
      </div>
      <p className="cart-total">Rs {item.price * item.quantity}</p>
      <button className="remove" onClick={() => removeFromCart(item.id)}>Remove</button>
    </div>
  );
}

export default CartItem;
