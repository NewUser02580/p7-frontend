import React, { useContext } from "react";
import API from "../services/api";
import { CartContext } from "../context/CartContext";

const Checkout = () => {

  const { cart } = useContext(CartContext);

  const placeOrder = async () => {

    const order = {
      items: cart,
      status: "Placed"
    };

    await API.post("/orders", order);

    alert("Order placed successfully!");
  };

  return (
    <div>

      <h2>Checkout</h2>

      <button onClick={placeOrder}>
        Place Order
      </button>

    </div>
  );
};

export default Checkout;