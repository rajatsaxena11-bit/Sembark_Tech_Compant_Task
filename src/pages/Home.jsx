import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { FaShoppingCart } from "react-icons/fa";
import { useCart } from "../context/CartContext";

import "../assets/css/home.css";

export default function Home() {

    const [products, setProducts] = useState([]);
    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(false);
    const { addToCart } = useCart();

    const queryParams = new URLSearchParams(
        window.location.search
    );

    const initialCategory =
        queryParams.get("category") || "";

    const initialSort =
        queryParams.get("sort") || "";

    const [selectedCategory, setSelectedCategory] =
        useState(initialCategory);

    const [selectedSort, setSelectedSort] =
        useState(initialSort);

    const fetchCategories = async () => {

        try {

            const response = await fetch(
                "https://api.escuelajs.co/api/v1/categories"
            );

            const data = await response.json();

            setCategories(data);

        } catch (error) {

            console.log(error);
        }
    };

    const fetchProducts = async (category, sort) => {

        try {

            setLoading(true);

            let apiUrl =
                "https://api.escuelajs.co/api/v1/products";

            if (category) {

                apiUrl =
                    `https://api.escuelajs.co/api/v1/categories/${category}/products`;
            }

            const response = await fetch(apiUrl);

            let data = await response.json();

            if (sort === "low") {

                data = [...data].sort(
                    (a, b) => a.price - b.price
                );
            }

            if (sort === "high") {

                data = [...data].sort(
                    (a, b) => b.price - a.price
                );
            }

            setProducts(data);

            setLoading(false);

        } catch (error) {

            console.log(error);

            setLoading(false);
        }
    };

    const handleCategoryChange = (e) => {

        const value = e.target.value;

        setSelectedCategory(value);

        const params = new URLSearchParams(
            window.location.search
        );

        if (value) {

            params.set("category", value);

        } else {

            params.delete("category");
        }

        if (selectedSort) {

            params.set("sort", selectedSort);
        }

        window.history.pushState({}, "",
            `/?${params.toString()}`
        );

        fetchProducts(value, selectedSort);
    };

    const handleSortChange = (e) => {

        const value = e.target.value;

        setSelectedSort(value);

        const params = new URLSearchParams(
            window.location.search
        );

        if (value) {

            params.set("sort", value);

        } else {

            params.delete("sort");
        }

        if (selectedCategory) {

            params.set(
                "category",
                selectedCategory
            );
        }

        window.history.pushState(
            {},
            "",
            `/?${params.toString()}`
        );

        fetchProducts(selectedCategory, value);
    };

    useEffect(() => {

        fetchCategories();

        fetchProducts(
            initialCategory,
            initialSort
        );

    }, []);

    return (
        <div className="home">
            <div className="filter-section">
                <select
                    value={selectedCategory}
                    onChange={handleCategoryChange}
                >
                    <option value="">
                        All Categories
                    </option>

                    {categories.map((category) => (
                        <option
                            key={category.id}
                            value={category.id}
                        >
                            {category.name}
                        </option>
                    ))}
                </select>

                <select
                    value={selectedSort}
                    onChange={handleSortChange}
                >
                    <option value="">
                        Sort By Price
                    </option>

                    <option value="low">
                        Low To High
                    </option>

                    <option value="high">
                        High To Low
                    </option>
                </select>

            </div>

            {loading && (
                <h2 className="loading">
                    Loading Products...
                </h2>
            )}

            <div className="product-grid">

                {products.map((product) => (

                    <div
                        className="product-card"
                        key={product.id}
                    >

                        <div className="product-image">

                            <img
                                src={product.images[0]}
                                alt={product.title}
                            />

                        </div>

                        <div className="product-content ">

                            <h3>
                                {product.title}
                            </h3>

                            <p className="price">
                                ${product.price}
                            </p>

                            <div className="d-flex gap-2 mt-3">

                                <Link
                                    to={`/product/${product.id}/details`}
                                    className="btn btn-dark w-50"
                                >
                                    View Details
                                </Link>

                                <button
                                    className="cart-btn w-50"
                                    onClick={() => addToCart(product)}
                                >
                                    <FaShoppingCart />
                                    Add To Cart
                                </button>

                            </div>

                        </div>

                    </div>

                ))}

            </div>

        </div>
    );
}