import axios from 'axios';

const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Attach JWT token to admin requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('technovista_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Response interceptor for error handling
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('technovista_token');
      localStorage.removeItem('technovista_admin');
    }
    return Promise.reject(error);
  }
);

// ─── Public API ───────────────────────────────────────────────
export const fetchEvents = () => api.get('/events');
export const fetchEvent = (id) => api.get(`/events/${id}`);
export const fetchSponsors = () => api.get('/sponsors');

// ─── Registration ─────────────────────────────────────────────
export const registerForEvent = (data) => api.post('/register', data);

// ─── Admin Auth ───────────────────────────────────────────────
export const adminLogin = (credentials) => api.post('/admin/login', credentials);
export const getAdminProfile = () => api.get('/admin/me');

// ─── Admin Events ─────────────────────────────────────────────
export const fetchAllEvents = () => api.get('/events/all');
export const createEvent = (data) => api.post('/events', data);
export const updateEvent = (id, data) => api.put(`/events/${id}`, data);
export const deleteEvent = (id) => api.delete(`/events/${id}`);

// ─── Admin Registrations ─────────────────────────────────────
export const fetchRegistrations = (eventId) =>
  api.get('/registrations', { params: eventId ? { eventId } : {} });
export const exportRegistrations = (eventId) =>
  api.get('/registrations/export', {
    params: eventId ? { eventId } : {},
    responseType: 'blob',
  });

// ─── Admin Sponsors ──────────────────────────────────────────
export const createSponsor = (data) => api.post('/sponsors', data);
export const updateSponsor = (id, data) => api.put(`/sponsors/${id}`, data);
export const deleteSponsor = (id) => api.delete(`/sponsors/${id}`);

export default api;
