import axios from 'axios';

// In development, Vite proxies /api to http://localhost:5000
// In production, set VITE_API_URL to your deployed backend URL
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || '/api',
  timeout: 15000,
  headers: { 'Content-Type': 'application/json' },
});

export default api;
