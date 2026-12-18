
import { Link } from "react-router-dom";

export default function Home() {
  return (
    <main className="hero">
      <div>
        <h1>Welcome to ShopEZ</h1>
        <p>Your one-stop online shopping destination.</p>
        <Link className="button-link" to="/products">
          Explore Products
        </Link>
      </div>
    </main>
  );
}
