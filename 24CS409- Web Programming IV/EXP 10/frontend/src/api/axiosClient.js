import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || '/api';

const axiosClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 15000,
});

// Attach JWT token to every outgoing request if present
axiosClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('smart_timetable_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Normalize backend and network errors into consistent Error objects
axiosClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response) {
      const { status, data } = error.response;

      if (status === 401) {
        localStorage.removeItem('smart_timetable_token');
        localStorage.removeItem('smart_timetable_user');
        window.dispatchEvent(new Event('auth:unauthorized'));
      }

      const message =
        data?.message ||
        (Array.isArray(data?.errors) && data.errors[0]) ||
        `Request failed with status ${status}`;

      return Promise.reject(new Error(message));
    }

    if (error.request) {
      return Promise.reject(
        new Error(
          'Unable to connect to the server. Please verify the backend is running.'
        )
      );
    }

    return Promise.reject(
      new Error(error.message || 'An unexpected error occurred.')
    );
  }
);

export default axiosClient;
