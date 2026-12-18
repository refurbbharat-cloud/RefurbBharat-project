import { useState, useEffect } from "react";
import { Package, ShoppingBag } from "lucide-react";
import { Link } from "react-router-dom";
import "../components/style/MyOrders.css";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import api from "../services/api";
import {myOrders} from "../services/trackOrder";

const MyOrders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

const {token} = useAuth();

  useEffect(() => {
    const fetchOrders = async () => {
      try{
        const response = await myOrders(token);

        // const data = response.data;
        console.log("Fetched orders:", response.orders);
      // console.log("api data",response.data);
      
      setOrders(response.orders || []);
    }catch (error) {
      console.error
      ("Error fetching orders:", error.response?.data?.message || 
        error.message); 
    } finally {
      setLoading(false);
    } 
  };

  if(token) {``
    fetchOrders();
  }else {
    setOrders([]);
    setLoading(false);
  }
  },
  [token]
);  //usestate closed 

  if (loading) {
    return <div className="my-orders-page">Loading orders...</div>;
  }

  return (
    <main className="my-orders-page">
      <div className="my-orders-header">
        <Package size={30} />
        <div>
          <h1>My Orders</h1>
          <p>View and track your RefurbBharat purchases.</p>
          
        </div>
      </div>

      {orders.length === 0 ? (
        <div className="orders-empty">
          <ShoppingBag size={52} />
          <h2>No orders yet</h2>
          <p>
            You haven't placed any orders yet.
            Explore our refurbished products to get started.
          </p>
          <Link to="/shop" className="orders-shop-button">
            Explore Products
          </Link>
        </div>
      ) : (
        <div className="orders-list">
          {orders.map((order) => (
            <div className="order-card" key={order._id}>
              <h3>Order #{order.orderNumber}</h3>
              <div className="order-products">
                {/* <strong>Products:</strong> */}
                {order.products?.map((item, index) => (
                  <p key={item.id || index}>
                    Products :  
                    {item.name || item.product?.name || "Product name unavailable"}  * {item.quantity}
                  </p>
                ))}
              </div>
              <p>Payment Status: {order.paymentStatus}</p>
              <p>Status: {order.orderStatus}</p>
              <p>Total: ₹{order.totalAmount}</p>
            </div>
          ))}
        </div>
      )}
    </main>
  );
};

export default MyOrders;
