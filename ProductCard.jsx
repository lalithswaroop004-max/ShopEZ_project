
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

export default function ProductCard({ product, onWishlist }) {
  const { addToCart } = useCart();

  return (
    <div className="product-card">
      <Link to={`/products/${product._id}`}>
        <img
          src={product.image || "https://placehold.co/300x200"}
          alt={product.name}
        />
        <h3>{product.name}</h3>
      </Link>

      <p>₹{product.price}</p>
      <p>Stock: {product.stock}</p>

      <button
        disabled={product.stock < 1}
        onClick={() => addToCart(product)}
      >
        Add to Cart
      </button>

      <button onClick={() => onWishlist?.(product)}>
        Add to Wishlist
      </button>
    </div>
  );
}
