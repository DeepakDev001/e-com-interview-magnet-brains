import React from "react";
import { FaTimesCircle } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { all_routes } from "../router/all_routers";

const OrderFailed = () => {
  const route = all_routes;
  const navigate = useNavigate();

  return (
    <div
      style={{
        maxWidth: "600px",
        margin: "2rem auto",
        padding: "1rem",
        textAlign: "center",
        border: "1px solid #ddd",
        borderRadius: "8px",
        boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
        background: "#fff",
      }}
    >
      <h1
        style={{
          color: "#f44336",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <FaTimesCircle style={{ marginRight: "10px" }} />
        Payment Failed
      </h1>
      <p style={{ marginBottom: "1.5rem" }}>
        Your payment was not completed or was cancelled.
        <br />
        No money has been deducted.
      </p>

      <div style={{ display: "flex", gap: "10px", justifyContent: "center" }}>
        <button
          onClick={() => navigate(route.orderCart)}
          style={{
            padding: "0.8rem 1.6rem",
            backgroundColor: "#4CAF50",
            color: "#fff",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer",
            fontWeight: 600,
          }}
        >
          Try Again
        </button>
      </div>
    </div>
  );
};

export default OrderFailed;
