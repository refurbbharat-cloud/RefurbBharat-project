import api from './api';

export const sellInquiry = async (inquiryData,token) => {
    try {
        const response = await api.post('/sell', inquiryData, {
            headers: {
                authorization: `Bearer ${token}`
            }
        });
        return response.data;
    } catch (error) {
        console.error('Error submitting sell inquiry:', error);
        throw error;
    }   
}