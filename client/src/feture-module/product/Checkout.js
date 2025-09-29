//=== src/components/product/Checkout.js
import React, { useEffect, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { CardElement, useStripe, useElements } from "@stripe/react-stripe-js";
import { clearCart } from "../../core/data/redux/slices/product/cart/cartSlice";
import { base_url } from "../../environment";
import { useNavigate } from "react-router";
import { all_api_endpoit } from "../api/all_api";
import { all_routes } from "../router/all_routers";
import Swal from "sweetalert2";
import "../../style/Checkout.css";
import { getUserInfo } from "../../core/util/getAuthHeader";

const Checkout = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const api = all_api_endpoit;
  const route = all_routes;
  const stripe = useStripe();
  const elements = useElements();
  const { cartItems } = useSelector((state) => state.productCart);
  const [loading, setLoading] = useState(false);
  const [email, setEmail] = useState("");

  //=== Get email from token on mount
  useEffect(() => {
    const userInfo = getUserInfo();
    if (userInfo && userInfo.email) {
      setEmail(userInfo.email);
    }
  }, []);

  const total = cartItems.reduce((sum, item) => sum + item.price * item.qty, 0);

  const handlePayment = async () => {
    if (!stripe || cartItems.length === 0) return;

    setLoading(true);

    try {
      const res = await fetch(`${base_url}${api.createOrder}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
        body: JSON.stringify({
          products: cartItems.map(({ _id, name, price, qty }) => ({
            productId: _id,
            name,
            price,
            quantity: qty,
          })),
        }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Failed to create order");

      const card = elements.getElement(CardElement);
      const payment = await stripe.confirmCardPayment(data.clientSecret, {
        payment_method: { card },
      });

      if (payment.error) {
        Swal.fire({
          icon: "error",
          title: "Payment Failed",
          text: payment.error.message,
          confirmButtonColor: "#f44336",
        }).then(() => navigate(route.orderFaild));
      } else if (payment.paymentIntent.status === "succeeded") {
        Swal.fire({
          icon: "success",
          title: "Payment Successful!",
          text: `Your order number is ${data.orderNumber}`,
          confirmButtonColor: "#4CAF50",
        }).then(() => {
          dispatch(clearCart());
          navigate(`/order-success/${data.orderId}`);
        });
      }
    } catch (err) {
      Swal.fire({
        icon: "error",
        title: "Error",
        text: err.message,
        confirmButtonColor: "#f44336",
      });
    }

    setLoading(false);
  };

  return (
    <div className="checkout-card">
      <h2 className="checkout-title">Secure Checkout</h2>
      <p className="checkout-total">
        Total: <strong>₹{total}</strong>
      </p>

      <div className="checkout-email mb-3">
        <label htmlFor="email">Email</label>
        <input
          type="email"
          id="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Enter your email"
          disabled
        />
      </div>

      <div className="checkout-card-element">
        <CardElement options={{ style: { base: { fontSize: "16px" } } }} />
      </div>

      <button
        className="checkout-button"
        onClick={handlePayment}
        disabled={!stripe || loading}
      >
        {loading ? "Processing..." : `Pay ₹${total}`}
      </button>
    </div>
  );
};

export default Checkout;
