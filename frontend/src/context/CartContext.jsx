
import {
    createContext,
    useContext,
    useState,
    useEffect
} from "react";

import api from "../services/api";

const CartContext = createContext();

export const CartProvider = ({ children }) => {

    const [cartItems, setCartItems] = useState([]);
    const [cartMessage, setcartMessage] = useState("");

    // Fetch accepted bid products from backend
    const refreshCart = async () => {
        try {
            const token = localStorage.getItem("token");

            if (!token) return;

            const response = await api.get("/cart");

            const backendItems = response.data.items || [];

            setCartItems((currentItems) => {

                // Preserve normal frontend cart products
                const normalItems = currentItems.filter(
                    (item) => !item.bidId
                );

                // Add accepted bid products from MongoDB
                const mergedItems = [...normalItems];

                backendItems.forEach((item) => {

                    const alreadyExists = mergedItems.some(
                        (existing) =>
                            existing.bidId &&
                            existing.bidId === item.bidId
                    );

                    if (!alreadyExists) {
                        mergedItems.push({
                            ...item,
                            isSellerProduct: true
                        });
                    }
                });

                return mergedItems;
            });

        } catch (error) {
            console.error(
                "Unable to fetch backend cart:",
                error.response?.data || error.message
            );
        }
    };

    // Fetch when CartProvider mounts
    useEffect(() => {
        refreshCart();
    }, []);

    // Identify cart item correctly
    const isSameItem = (item, product) => {
        if (item.bidId || product.bidId) {
            return item.bidId === product.bidId;
        }

        return (
            item.id === product.id &&
            Boolean(item.isSellerProduct) ===
            Boolean(product.isSellerProduct)
        );
    };

    // Add product to cart
    const addToCart = (product) => {

        setCartItems((currentItems) => {

            const existingItem = currentItems.find(
                (item) => isSameItem(item, product)
            );

            if (existingItem) {
                return currentItems.map((item) =>
                    isSameItem(item, product)
                        ? {
                            ...item,
                            quantity: item.quantity + 1
                        }
                        : item
                );
            }

            return [
                ...currentItems,
                {
                    ...product,
                    isSellerProduct: Boolean(product.isSellerProduct),
                    quantity: product.quantity || 1
                }
            ];
        });

        setcartMessage("Added to Cart Successfully.");

        setTimeout(() => {
            setcartMessage("");
        }, 2500);
    };

    // Remove product
    const removeFromCart = (product) => {
        setCartItems((currentItems) =>
            currentItems.filter(
                (item) => !isSameItem(item, product)
            )
        );
    };

    // Increase quantity
    const increaseQuantity = (product) => {
        setCartItems((currentItems) =>
            currentItems.map((item) =>
                isSameItem(item, product)
                    ? {
                        ...item,
                        quantity: item.quantity + 1
                    }
                    : item
            )
        );
    };

    // Decrease quantity
    const decreaseQuantity = (product) => {
        setCartItems((currentItems) =>
            currentItems
                .map((item) =>
                    isSameItem(item, product)
                        ? {
                            ...item,
                            quantity: item.quantity - 1
                        }
                        : item
                )
                .filter((item) => item.quantity > 0)
        );
    };

    // Total number of products
    const cartCount = cartItems.reduce(
        (total, item) => total + item.quantity,
        0
    );

    // Total price
    const cartTotal = cartItems.reduce(
        (total, item) =>
            total + Number(item.price) * item.quantity,
        0
    );

    return (
        <CartContext.Provider
            value={{
                cartItems,
                addToCart,
                removeFromCart,
                increaseQuantity,
                decreaseQuantity,
                cartCount,
                cartTotal,
                cartMessage,
                setcartMessage,
                refreshCart
            }}
        >
            {children}
        </CartContext.Provider>
    );
};

export const useCart = () => {
    return useContext(CartContext);
};
