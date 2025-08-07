import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5001/api';

// Create an axios instance with defaults
const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json'
  }
});

// Add request interceptor to include auth token if available
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Bookings API
export const bookingsAPI = {
  createBooking: async (bookingData: {
    venueId: string;
    date: string;
    timeSlot: string;
    sport: string;
  }) => {
    try {
      // Send the venue ID directly - the backend will handle conversion
      const response = await api.post('/bookings', bookingData);
      return response.data;
    } catch (error) {
      console.error('Error creating booking:', error);
      throw error;
    }
  },
  
  getMyBookings: async () => {
    const response = await api.get('/bookings');
    return response.data;
  },
  
  getBookingById: async (id: string) => {
    const response = await api.get(`/bookings/${id}`);
    return response.data;
  },
  
  updateBooking: async (id: string, status: string) => {
    const response = await api.put(`/bookings/${id}`, { status });
    return response.data;
  },
  
  cancelBooking: async (id: string) => {
    const response = await api.delete(`/bookings/${id}`);
    return response.data;
  }
};

// Rentals API
export const rentalsAPI = {
  createRental: async (rentalData: {
    gearId: string;
    quantity: number;
    startDate: string;
    endDate: string;
    deliveryOption: 'pickup' | 'delivery';
  }) => {
    try {
      // Send the gear ID directly - the backend will handle conversion
      const response = await api.post('/rentals', rentalData);
      return response.data;
    } catch (error) {
      console.error('Error creating rental:', error);
      throw error;
    }
  },
  
  getMyRentals: async () => {
    try {
      console.log('Making API request to /rentals endpoint');
      const token = localStorage.getItem('token');
      console.log('Auth token available:', !!token);
      
      // Check and log if we have a properly formatted authorization header
      const response = await api.get('/rentals');
      console.log('Rental API response received:', response.status);
      
      // Log the full response for debugging
      console.log('Full response structure:', response);
      
      // Check if response.data is already an array
      if (Array.isArray(response.data)) {
        console.log('Response data is an array, returning directly');
        return { data: response.data };
      }
      
      // Check if response.data has a data property that's an array
      if (response.data && Array.isArray(response.data.data)) {
        console.log('Response has nested data array, returning structured response');
        return {
          success: response.data.success,
          count: response.data.count,
          data: response.data.data
        };
      }
      
      // If we get here, the response format wasn't recognized
      console.error('Unexpected API response format:', response.data);
      throw new Error('Invalid API response format - unable to find rental data');
    } catch (error: any) {
      console.error('Error fetching rentals:', error);
      console.error('Response data:', error.response?.data);
      console.error('Status code:', error.response?.status);
      throw error;
    }
  },
  
  getRentalById: async (id: string) => {
    const response = await api.get(`/rentals/${id}`);
    return response.data;
  },
  
  updateRental: async (id: string, status: string) => {
    const response = await api.put(`/rentals/${id}`, { status });
    return response.data;
  },
  
  cancelRental: async (id: string) => {
    const response = await api.delete(`/rentals/${id}`);
    return response.data;
  }
};

// Venues API
export const venuesAPI = {
  getAllVenues: async () => {
    const response = await api.get('/venues');
    return response.data;
  },
  
  getVenueById: async (id: string) => {
    const response = await api.get(`/venues/${id}`);
    return response.data;
  }
};

// Gear API
export const gearAPI = {
  getAllGear: async () => {
    const response = await api.get('/gear');
    return response.data;
  },
  
  getGearById: async (id: string) => {
    const response = await api.get(`/gear/${id}`);
    return response.data;
  }
};

export default api; 