
import { useEffect, useState } from "react";
import api from "../services/api";

export default function Orders() {
  const [orders, setOrders] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    api.get("/orders/my")
      .then(({ data }) => setOrders(data))
      .catch(err => setError(
        err.response?.data?.message || "Unable to load orders"
      ));
  }, []);

  return (
    <main className="container">
      <h1>My Orders</h1>

      {error && <p className="error">{error}</p>}

      {orders.map(order => (
        <article className="order-card" key={order._id}>
          <h3>Order #{order._id.slice(-7)}</h3>
          <p>Status: {order.status}</p>

          {order.items.map((item, index) => (
            <p key={index}>
              {item.name} × {item.quantity}
              {" — "}₹{item.price * item.quantity}
            </p>
          ))}

          <h3>Total: ₹{order.totalAmount}</h3>
        </article>
      ))}

      {!orders.length && !error && <p>No orders found.</p>}
    </main>
  );
}
