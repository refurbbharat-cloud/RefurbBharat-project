import api from './api';

export const trackOrder =async (orderId) => {
    try {
        const response = await api.get(`/orders/track/${orderId}`);
        return response.data;
    }
    catch(error) {
        console.error("Error tracking order:", error);
        throw error;
    }
};

export const myOrders = async (token) => {
    try {
        const response = await api.get("/orders/my-orders", {
            headers: {
                "Authorization": `Bearer ${token}`
            }
        });
        return response.data;
    } catch (error) {
        console.error("Error fetching my orders:", error);
        throw error;
    }
};