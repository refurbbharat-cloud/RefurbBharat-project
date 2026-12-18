import { useCart } from "../context/CartContext";


const CartNotification = () => {

    const { cartMessage } = useCart();


    if (!cartMessage) {
        return null;
    }


    return (

        <div className="cart-success-message">

        <span className="success-icon">
            ✓
        </span>

        <span>
            {cartMessage}
        </span>

        </div>

    );

};


export default CartNotification;