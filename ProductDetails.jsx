
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../services/api";
import { useCart } from "../context/CartContext";

export default function ProductDetails() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [error, setError] = useState("");
  const { addToCart } = useCart();

  useEffect(() => {
    api.get(`/products/${id}`)
      .then(({ data }) => setProduct(data))
      .catch(err => setError(
        err.response?.data?.message || "Product not found"
      ));
  }, [id]);

  if (error) return <p className="container">{error}</p>;
  if (!product) return <p className="container">Loading...</p>;

  return (
    <main className="container detail-layout">
      <img
        src={product.image || "https://placehold.co/500x350"}
        alt={product.name}
      />

      <div>
        <h1>{product.name}</h1>
        <p>{product.description}</p>
        <h2>₹{product.price}</h2>
        <p>Available stock: {product.stock}</p>

        <button
          disabled={product.stock < 1}
          onClick={() => addToCart(product)}
        >
          Add to Cart
        </button>
      </div>
    </main>
  );
}
