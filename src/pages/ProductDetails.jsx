import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

import "../assets/css/productdetails.css";

export default function ProductDetails() {
    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);

    const { addToCart } = useCart();

    const { id } = useParams();
    
    const fetchProduct = async () => {

        try {

            const response = await fetch(
                "https://api.escuelajs.co/api/v1/products"
            );

            const data = await response.json();

            const singleProduct = data.find(
                (item) => item.id === Number(id)
            );

            setProduct(singleProduct);

            setLoading(false);

        } catch (error) {

            console.log(error);

            setLoading(false);
        }
    };

    useEffect(() => {

        fetchProduct();

    }, []);

    if (loading) {

        return (
            <h1 className="loading">
                Loading Product...
            </h1>
        );
    }

    return (

        <div className="product-details">

            <div className="details-container">

                <div className="details-image">

                    <img
                        src={product.images[0]}
                        alt={product.title}
                    />

                </div>

                <div className="details-content">

                    <h1>
                        {product.title}
                    </h1>

                    <p className="description">
                        {product.description}
                    </p>

                    <h2>
                        ${product.price}
                    </h2>

                    <div className="button-group">

                        <button
                            onClick={() =>
                                addToCart(product)
                            }
                        >
                            Add To Cart
                        </button>

                        <Link to="/">
                            Back To Home
                        </Link>

                    </div>

                </div>

            </div>

        </div>
    );
}