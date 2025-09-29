import React from "react";
import { Elements } from "@stripe/react-stripe-js";
import { loadStripe } from "@stripe/stripe-js";
import Cart from "../product/Cart";
import Checkout from "../product/Checkout";

const stripePromise = loadStripe( "pk_test_51SCBAk3SMxr6HuWslZuC994RA1oM1d0seVSS8trB1YEi6XWS3194RDUiTOJusJ5ob2DSDzPSuS4XsHry5bigTcej00u5kd8x9g" );

const CartPage = () => {
    return (
        <Elements stripe={ stripePromise }>
            <div style={ { display: "flex", gap: "20px" } }>
                <div style={ { flex: 1 } }>
                    <Cart />
                    <Checkout />
                </div>
            </div>
        </Elements>
    );
};

export default CartPage;