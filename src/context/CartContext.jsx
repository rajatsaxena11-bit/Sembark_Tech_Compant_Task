import React, {
    createContext,
    useContext,
    useEffect,
    useState,
} from "react";

const CartContext = createContext();

export const useCart = () =>
    useContext(CartContext);

export const CartProvider = ({ children }) => {
    const [cart, setCart] = useState([]);

    useEffect(() => {

        const storedCart =
            JSON.parse(localStorage.getItem("cart")) || [];

        setCart(storedCart);

    }, []);

    useEffect(() => {

        localStorage.setItem(
            "cart",
            JSON.stringify(cart)
        );

    }, [cart]);

    const addToCart = (product) => {

        setCart((prevCart) => {

            const existingItem = prevCart.find(
                (item) => item.id === product.id
            );

            let updatedCart;

            if (existingItem) {

                updatedCart = prevCart.map((item) =>
                    item.id === product.id
                        ? {
                            ...item,
                            quantity: item.quantity + 1,
                        }
                        : item
                );

            } else {

                updatedCart = [
                    ...prevCart,
                    {
                        ...product,
                        quantity: 1,
                    },
                ];
            }

            return updatedCart;
        });
    };

    const removeFromCart = (id) => {

        const updatedCart = cart.filter(
            (item) => item.id !== id
        );

        setCart(updatedCart);
    };

    const clearCart = () => {

        setCart([]);
    };

    const cartCount = cart.reduce(
        (total, item) =>
            total + item.quantity,
        0
    );

    const cartTotal = cart.reduce(
        (total, item) =>
            total + item.price * item.quantity,
        0
    );

    return (

        <CartContext.Provider
            value={{
                cart,
                setCart,
                addToCart,
                removeFromCart,
                clearCart,
                cartCount,
                cartTotal,
            }}
        >
            {children}
        </CartContext.Provider>

    );
};