


import { BrowserRouter, Routes, Route } from "react-router-dom";

import { AuthProvider } from "./context/AuthContext";
import { CartProvider } from "./context/CartContext";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ProtectedRoute from "./components/ProtectedRoute";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Products from "./pages/Products";
import ProductDetails from "./pages/ProductDetails";
import Cart from "./pages/Cart";
import Wishlist from "./pages/Wishlist";
import Orders from "./pages/Orders";
import AdminDashboard from "./pages/AdminDashboard";
import SellerDashboard from "./pages/SellerDashboard";
import DeliveryDashboard from "./pages/DeliveryDashboard";

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <CartProvider>
          <Navbar />

          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />

            <Route path="/products" element={<Products />} />
            <Route
              path="/products/:id"
              element={<ProductDetails />}
            />

            <Route path="/cart" element={<Cart />} />
            <Route path="/wishlist" element={<Wishlist />} />

            <Route element={<ProtectedRoute />}>
              <Route path="/orders" element={<Orders />} />
            </Route>

            <Route element={<ProtectedRoute roles={["admin"]} />}>
              <Route
                path="/admin"
                element={<AdminDashboard />}
              />
            </Route>

            <Route element={<ProtectedRoute roles={["seller"]} />}>
              <Route
                path="/seller"
                element={<SellerDashboard />}
              />
            </Route>

            <Route element={<ProtectedRoute roles={["delivery"]} />}>
              <Route
                path="/delivery"
                element={<DeliveryDashboard />}
              />
            </Route>

            <Route
              path="*"
              element={<h1 className="container">404 - Page Not Found</h1>}
            />
          </Routes>

          <Footer />
        </CartProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}
