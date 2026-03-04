import axios from 'axios';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const api = axios.create({
    baseURL: API_URL
});

// Add token to requests if available
api.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem('token');
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

// Auth API
export const authAPI = {
    register: (userData) => api.post('/auth/register', userData),
    login: (credentials) => api.post('/auth/login', credentials)
};

// Places API
export const placesAPI = {
    getAll: () => api.get('/places'),
    getById: (id) => api.get(`/places/${id}`),
    create: (placeData) => api.post('/places', placeData)
};

// Overpass API (fetch real places from OpenStreetMap)
export const overpassAPI = {
    getNearby: (lat, lon, radius = 5000) => api.post('/overpass/nearby', { lat, lon, radius })
};

export default api;
