import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";

import ProductList from "./components/ProductList";
import ProductDetail from "./components/ProductDetail";
import Cart from "./components/Cart";
import Checkout from "./components/Checkout";

import { CartProvider } from "./context/CartContext";


function App() {

  return (

    <CartProvider>

      <Router>

        <nav>
          <Link to="/">Products</Link> |
          <Link to="/cart">Cart</Link> |
          <Link to="/checkout">Checkout</Link>
        </nav>

        <Routes>

          <Route path="/" element={<ProductList />} />

          <Route path="/product/:id" element={<ProductDetail />} />

          <Route path="/cart" element={<Cart />} />

          <Route path="/checkout" element={<Checkout />} />

        </Routes>

      </Router>

    </CartProvider>

  );
}

export default App;