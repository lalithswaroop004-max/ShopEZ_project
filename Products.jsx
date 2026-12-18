
import { useEffect, useState } from "react";
import api from "../services/api";
import ProductCard from "../components/ProductCard";

export default function Products() {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [error, setError] = useState("");

  const [wishlist, setWishlist] = useState(() =>
    JSON.parse(localStorage.getItem("shopez_wishlist") || "[]")
  );

  useEffect(() => {
    api.get("/products", { params: { search } })
      .then(({ data }) => {
        setProducts(data);
        setError("");
      })
      .catch(() => {
        setError("Unable to load products");
      });
  }, [search]);

  const addWishlist = (product) => {
    const updated = wishlist.some(p => p._id === product._id)
      ? wishlist
      : [...wishlist, product];

    setWishlist(updated);
    localStorage.setItem(
      "shopez_wishlist",
      JSON.stringify(updated)
    );
  };

  return (
    <main className="container">
      <h1>Our Products</h1>

      <input
        placeholder="Search products..."
        value={search}
        onChange={e => setSearch(e.target.value)}
      />

      {error && <p className="error">{error}</p>}

      <div className="product-grid">
        {products.map(product => (
          <ProductCard
            key={product._id}
            product={product}
            onWishlist={addWishlist}
          />
        ))}
      </div>

      {!products.length && !error && <p>No products found.</p>}
    </main>
  );
}
const fetchProducts = async () => {
  try {
    const response = await api.get("/products");
    setProducts(response.data);
  } catch (error) {
    console.error("Error fetching products:", error);
  }
};
fetchProducts();