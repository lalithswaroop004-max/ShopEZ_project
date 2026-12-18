
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";
import api from "../services/api";

export default function Cart() {
  const {
    items,
    removeFromCart,
    changeQuantity,
    total,
    clearCart
  } = useCart();

  const { user } = useAuth();
  const [address, setAddress] = useState("");
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const checkout = async () => {
    if (!user) return navigate("/login");

    try {
      await api.post("/orders", {
        shippingAddress: address,
        items: items.map(item => ({
          productId: item._id,
          quantity: item.quantity
        }))
      });

      clearCart();
      navigate("/orders");
    } catch (err) {
      setMessage(
        err.response?.data?.message || "Order failed"
      );
    }
  };

  return (
    <main className="container">
      <h1>Shopping Cart</h1>

      {message && <p className="error">{message}</p>}

      {!items.length ? (
        <p>Your cart is empty. <Link to="/products">Shop now</Link></p>
      ) : (
        <>
          {items.map(item => (
            <div className="cart-row" key={item._id}>
              <img
                src={item.image || "https://placehold.co/100"}
                alt={item.name}
              />

              <div className="cart-info">
                <strong>{item.name}</strong>
                <span>₹{item.price}</span>
              </div>

              <input
                type="number"
                min="1"
                max={item.stock}
                value={item.quantity}
                onChange={e =>
                  changeQuantity(
                    item._id,
                    Math.min(item.stock, Number(e.target.value))
                  )
                }
              />

              <button
                onClick={() => removeFromCart(item._id)}
              >
                Remove
              </button>
            </div>
          ))}

          <h2>Total: ₹{total.toFixed(2)}</h2>

          <label>
            Delivery Address
            <textarea
              value={address}
              onChange={e => setAddress(e.target.value)}
            />
          </label>

          <button
            disabled={!address.trim()}
            onClick={checkout}
          >
            Place Order
          </button>
        </>
      )}
    </main>
  );
}
