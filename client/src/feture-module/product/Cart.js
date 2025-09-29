//======= src/components/product/Cart.jsx
import React from "react";
import { useSelector, useDispatch } from "react-redux";
import {
  removeFromCart,
  clearCart,
} from "../../core/data/redux/slices/product/cart/cartSlice";
import { FaTrashAlt, FaShoppingCart } from "react-icons/fa";

const Cart = () => {
  const dispatch = useDispatch();
  const { cartItems } = useSelector((state) => state.productCart);

  const total = cartItems.reduce((sum, item) => sum + item.price * item.qty, 0);

  return (
    <div
      className="cart-container"
      style={{
        maxWidth: "600px",
        margin: "2rem auto",
        padding: "1rem",
        border: "1px solid #ddd",
        borderRadius: "8px",
        boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
        backgroundColor: "#fff",
      }}
    >
      <h3
        style={{
          display: "flex",
          alignItems: "center",
          gap: "8px",
          fontSize: "1.5rem",
        }}
      >
        <FaShoppingCart color="#4CAF50" /> Cart ({cartItems.length})
      </h3>

      {cartItems.length === 0 && (
        <p style={{ textAlign: "center", padding: "1rem" }}>
          Your cart is empty 🛒
        </p>
      )}

      {cartItems.map((item) => (
        <div
          key={item._id}
          className="cart-item"
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            padding: "0.5rem 0",
            borderBottom: "1px solid #eee",
          }}
        >
          <div>
            <strong>{item.name}</strong> × {item.qty}
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
            <span style={{ fontWeight: "bold", color: "#333" }}>
              ₹{item.price * item.qty}
            </span>
            <button
              onClick={() => dispatch(removeFromCart(item._id))}
              style={{
                background: "none",
                border: "none",
                cursor: "pointer",
                color: "#f44336",
                fontSize: "1.2rem",
              }}
              title="Remove item"
            >
              <FaTrashAlt />
            </button>
          </div>
        </div>
      ))}

      {cartItems.length > 0 && (
        <div style={{ marginTop: "1rem" }}>
          <h4 style={{ textAlign: "right" }}>Total: ₹{total}</h4>
          <button
            onClick={() => dispatch(clearCart())}
            style={{
              display: "block",
              marginLeft: "auto",
              padding: "0.6rem 1.2rem",
              backgroundColor: "#f44336",
              color: "#fff",
              border: "none",
              borderRadius: "4px",
              cursor: "pointer",
            }}
          >
            <FaTrashAlt style={{ marginRight: "6px" }} /> Clear Cart
          </button>
        </div>
      )}
    </div>
  );
};

export default Cart;
