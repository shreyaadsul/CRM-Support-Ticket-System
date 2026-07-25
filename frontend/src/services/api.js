import axios from 'axios';

/**
 * Axios instance configured with the Flask backend API base URL.
 * Base URL pointing to Flask default dev server (http://127.0.0.1:5000/api).
 */
const API = axios.create({
  baseURL: 'http://127.0.0.1:5000/api',
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 10000,
});

/**
 * API Service functions mapped directly to Flask Backend REST Endpoints.
 */

// 1. GET /api/tickets - Fetch all tickets with optional search & status filters
export const fetchTickets = async (search = '', status = '') => {
  const params = {};
  if (search.trim()) params.search = search.trim();
  if (status.trim()) params.status = status.trim();

  const response = await API.get('/tickets', { params });
  return response.data;
};

// 2. GET /api/tickets/<ticket_id> - Fetch ticket details with internal notes
export const fetchTicketById = async (ticketId) => {
  const response = await API.get(`/tickets/${ticketId}`);
  return response.data;
};

// 3. POST /api/tickets - Create a new support ticket
export const createTicket = async (ticketData) => {
  const response = await API.post('/tickets', ticketData);
  return response.data;
};

// 4. PUT /api/tickets/<ticket_id> - Update ticket status and/or add internal note
export const updateTicket = async (ticketId, updateData) => {
  const response = await API.put(`/tickets/${ticketId}`, updateData);
  return response.data;
};

export default API;
