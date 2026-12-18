
import { useEffect, useState } from "react";
import api from "../services/api";

export default function SellerDashboard() {
  const [products, setProducts] = useState([]);
  const [message, setMessage] = useState("");

  const [form, setForm] = useState({
    name: "",
    description: "",
    price: "",
    stock: "",
    image: ""
  });

  const loadProducts = async () => {
    const { data } = await api.get("/products");
    setProducts(data);
  };

  useEffect(() => {
    loadProducts().catch(() => setMessage("Unable to load products"));
  }, []);

  const submit = async (e) => {
    e.preventDefault();

    try {
      await api.post("/products", {
        ...form,
        price: Number(form.price),
        stock: Number(form.stock)
      });

      setMessage("Product added successfully");

      setForm({
        name: "",
        description: "",
        price: "",
        stock: "",
        image: ""
      });

      await loadProducts();
    } catch (err) {
      setMessage(
        err.response?.data?.message || "Product creation failed"
      );
    }
  };

  return (
    <main className="container">
      <h1>Seller Dashboard</h1>
      {message && <p>{message}</p>}

      <section className="form-card">
        <h2>Add Product</h2>

        <form onSubmit={submit}>
          <input
            placeholder="Product name"
            required
            value={form.name}
            onChange={e =>
              setForm({ ...form, name: e.target.value })
            }
          />

          <textarea
            placeholder="Description"
            value={form.description}
            onChange={e =>
              setForm({ ...form, description: e.target.value })
            }
          />

          <input
            type="number"
            placeholder="Price"
            min="0"
            required
            value={form.price}
            onChange={e =>
              setForm({ ...form, price: e.target.value })
            }
          />

          <input
            type="number"
            placeholder="Stock"
            min="0"
            value={form.stock}
            onChange={e =>
              setForm({ ...form, stock: e.target.value })
            }
          />

          <input
            placeholder="Image URL"
            value={form.image}
            onChange={e =>
              setForm({ ...form, image: e.target.value })
            }
          />

          <button type="submit">Add Product</button>
        </form>
      </section>

      <h2>Available Products</h2>
      {products.map(product => (
        <p key={product._id}>
          {product.name} — ₹{product.price} — Stock: {product.stock}
        </p>
      ))}
    </main>
  );
}
