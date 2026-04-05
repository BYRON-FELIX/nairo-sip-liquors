import axios from 'axios';

const API = axios.create({
  baseURL: 'http://127.0.0.1:8000/api',
});

export const fetchProducts = (params) => API.get('/products/', { params });
export const fetchProduct = (slug) => API.get(`/products/${slug}/`);
export const fetchCategories = () => API.get('/products/categories/');
export const fetchOffers = () => API.get('/offers/');
export const placeOrder = (orderData) => API.post('/orders/', orderData);
export const fetchOrder = (id) => API.get(`/orders/${id}/`);
export const fetchDeliveryZones = () => API.get('/orders/zones/');