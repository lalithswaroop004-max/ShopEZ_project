
import { useEffect, useState } from "react";
import ProductCard from "../components/ProductCard";

export default function Wishlist() {
  const [items, setItems] = useState([]);

  useEffect(() => {
    setItems(
      JSON.parse(localStorage.getItem("shopez_wishlist") || "[]")
    );
  }, []);

  const remove = (product) => {
    const updated = items.filter(
      item => item._id !== product._id
    );

    setItems(updated);
    localStorage.setItem(
      "shopez_wishlist",
      JSON.stringify(updated)
    );
  };

  return (
    <main className="container">
      <h1>My Wishlist</h1>

      <div className="product-grid">
        {items.map(product => (
          <div key={product._id}>
            <ProductCard product={product} />
            <button onClick={() => remove(product)}>
              Remove
            </button>
          </div>
        ))}
      </div>

      {!items.length && <p>Your wishlist is empty.</p>}
    </main>
  );
}
