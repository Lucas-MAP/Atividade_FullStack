import axios from 'axios';

// URL base do backend (ajuste se usar render/vercel depois)
const api = axios.create({
  baseURL: 'http://localhost:5000'
});

export default api;