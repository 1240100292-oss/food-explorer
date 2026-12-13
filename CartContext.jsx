import { createContext, useContext, useReducer, useEffect } from "react";

const CartContext = createContext();

function cartReducer(state, action) {
  if (action.type === "ADD") {
    const found = state.find((item) => item.id === action.product.id);
    if (found) {
      return state.map((item) =>
        item.id === action.product.id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      );
    }
    return [...state, { ...action.product, quantity: 1 }];
  }

  if (action.type === "REMOVE") {
    return state.filter((item) => item.id !== action.id);
  }

  if (action.type === "UPDATE") {
    return state.map((item) =>
      item.id === action.id ? { ...item, quantity: action.quantity } : item
    );
  }

  if (action.type === "CLEAR") {
    return [];
  }

  return state;
}

export function CartProvider({ children }) {
  const [cart, dispatch] = useReducer(cartReducer, [], () => {
    const saved = localStorage.getItem("cart");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const addToCart = (product) => dispatch({ type: "ADD", product });
  const removeFromCart = (id) => dispatch({ type: "REMOVE", id });
  const updateQuantity = (id, quantity) => dispatch({ type: "UPDATE", id, quantity });
  const clearCart = () => dispatch({ type: "CLEAR" });

  return (
    <CartContext.Provider
      value={{ cart, totalItems, totalPrice, addToCart, removeFromCart, updateQuantity, clearCart }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  return useContext(CartContext);
}
