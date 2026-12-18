import api from './api';

export const Availability = async (requestData) => {
    try {   
        const response = await api.post('/availability', requestData);
        return response.data;
    } catch (error) {
        console.error("Error checking availability:", error);
        throw error;
    }
};