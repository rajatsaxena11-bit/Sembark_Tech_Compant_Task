import React from "react";

import { FaTrash } from "react-icons/fa";
import { useCart } from "../context/CartContext";

import "../assets/css/cart.css";

export default function Cart() {

    const {
        cart,
        removeFromCart,
        cartCount,
        cartTotal,
    } = useCart();

    return (

        <div className="cart-page">

            <h1 className="yourcart">Your Cart</h1>

            <div className="cart-summary">

                <h3 className="yourcart">
                    Total Items:
                    <span> {cartCount}</span>
                </h3>

                <h3 className="yourcart">
                    Total Price:
                    <span> ${cartTotal}</span>
                </h3>

            </div>

            <div className="cart-container">

                {cart.length > 0 ? (

                    cart.map((item) => (

                        <div
                            className="cart-card"
                            key={item.id}
                        >

                            <img
                                src={item.images[0]}
                                alt={item.title}
                            />

                            <div className="cart-content">

                                <h2 className="carttitle">{item.title}</h2>

                                <p className="carttitleprice">
                                    Price:
                                    ${item.price}
                                </p>

                                <p className="carttitleprice">
                                    Quantity: 
                                    {item.quantity}
                                </p>

                                <p className="carttitleprice">
                                    Total:
                                    $
                                    {item.price *
                                        item.quantity}
                                </p>

                                <button
                                    className="delete-cart-btn"
                                    onClick={() =>
                                        removeFromCart(item.id)
                                    }
                                >
                                    <FaTrash />
                                    Delete
                                </button>

                            </div>

                        </div>

                    ))

                ) : (

                    <div className="empty-cart-box">

                        <h2>No Product In Cart 🛒</h2>

                    </div>

                )}


            </div>

        </div>
    );
}