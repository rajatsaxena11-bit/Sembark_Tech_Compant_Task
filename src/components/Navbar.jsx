import React, { useState } from "react";
import { Link } from "react-router-dom";

import { useCart } from "../context/CartContext";

import {
    FaBars,
    FaTimes,
    FaChevronDown,
    FaShoppingCart,
} from "react-icons/fa";

import "../assets/css/navbar.css";


export default function Navbar() {
    const { cartCount } = useCart();
    const [menuOpen, setMenuOpen] = useState(false);
    const [courseDropdown, setCourseDropdown] = useState(false);

    const [courseDropdown1, setCourseDropdown1] =
        useState(false);

    const toggleDropdown = () => {
        setCourseDropdown(!courseDropdown);
    };

    const toggleDropdown1 = () => {
        setCourseDropdown1(!courseDropdown1);
    };

    return (
        <nav className="navbar">
            <div className="navbar-container">
                <Link to="/" className="navbar-logo">
                    Sembark Tech
                </Link>

                <ul
                    className={
                        menuOpen
                            ? "nav-menu active"
                            : "nav-menu"
                    }
                >
                    <li className="mt-3">
                        <Link to="/">HomePage</Link>
                    </li>
                </ul>

                <Link to="/cart" className="cart-icon">

                    <FaShoppingCart />

                    <span className="cart-count">
                        {cartCount}
                    </span>

                </Link>

            </div>

            <div
                className="menu-icon"
                onClick={() =>
                    setMenuOpen(!menuOpen)
                }
            >
                {menuOpen ? <FaTimes /> : <FaBars />}
            </div>

        </nav>
    );
}