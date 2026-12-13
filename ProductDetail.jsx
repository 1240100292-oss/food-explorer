import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

function ProductDetail() {
  const { id } = useParams();
  const { addToCart } = useCart();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch("/products.json")
      .then((res) => {
        if (!res.ok) {
          throw new Error("Failed to load product");
        }
        return res.json();
      })
      .then((data) => {
        const found = data.products.find((p) => p.id === Number(id));
        if (!found) {
          throw new Error("Product not found");
        }
        setProduct(found);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, [id]);

  if (loading) {
    return <p className="message">Loading...</p>;
  }

  if (error) {
    return (
      <div>
        <p className="message error">{error}</p>
        <p className="message"><Link to="/">Back to Home</Link></p>
      </div>
    );
  }

  return (
    <div className="container">
      <Link to="/">← Back</Link>
      <div className="detail">
        <img src={product.image} alt={product.name} />
        <div>
          <h1>{product.name}</h1>
          <p className="category">{product.category}</p>
          <p>{product.description}</p>
          <p className="price">Rs {product.price}</p>
          <button onClick={() => addToCart(product)}>Add to Cart</button>
        </div>
      </div>
    </div>
  );
}

export default ProductDetail;
