
import { useEffect, useState } from "react";
import api from "../services/api";

export default function DeliveryDashboard() {
  const [orders, setOrders] = useState([]);
  const [message, setMessage] = useState("");

  const loadOrders = () => {
    api.get("/orders")
      .then(({ data }) => setOrders(data))
      .catch(err => setMessage(
        err.response?.data?.message || "Unable to load orders"
      ));
  };

  useEffect(() => {
    loadOrders();
  }, []);

  const updateStatus = async (id, status) => {
    try {
      await api.patch(`/orders/${id}/status`, { status });
      setMessage("Order status updated");
      loadOrders();
    } catch (err) {
      setMessage(
        err.response?.data?.message || "Update failed"
      );
    }
  };

  return (
    <main className="container">
      <h1>Delivery Dashboard</h1>
      {message && <p>{message}</p>}

      {orders.map(order => (
        <article className="order-card" key={order._id}>
          <h3>Order #{order._id.slice(-7)}</h3>
          <p>Customer: {order.customer?.name}</p>
          <p>Address: {order.shippingAddress}</p>
          <p>Current status: {order.status}</p>

          <select
            value={order.status}
            onChange={e =>
              updateStatus(order._id, e.target.value)
            }
          >
            {[
              "Placed",
              "Processing",
              "Shipped",
              "Delivered",
              "Cancelled"
            ].map(status => (
              <option key={status} value={status}>
                {status}
              </option>
            ))}
          </select>
        </article>
      ))}

      {!orders.length && <p>No orders available.</p>}
    </main>
  );
}
