import axios from 'axios';

// Create axios instance with default configuration
const axiosInstance = axios.create({
    baseURL: 'http://localhost:5000',
    withCredentials: true, // Always send cookies with requests
    headers: {
        'Content-Type': 'application/json',
    },
});

export default axiosInstance;
