// src/services/eventAPI.js
import { apiCall, createAPI } from './apiClient';

const BASE_PATH = '/events';

export const eventAPI = {
  ...createAPI(BASE_PATH),
  
  // Additional custom methods
  getUpcomingEvents: () => apiCall(`${BASE_PATH}/upcoming`),
  getPastEvents: () => apiCall(`${BASE_PATH}/past`),
  getEventsByDateRange: (start, end) => apiCall(`${BASE_PATH}/range?start=${start}&end=${end}`),
  getFeaturedEvents: () => apiCall(`${BASE_PATH}/featured`),
};

// Individual exports
export const getAllEvents = () => apiCall(BASE_PATH);
export const getEventById = (id) => apiCall(`${BASE_PATH}/${id}`);
export const createEvent = (data) => apiCall(BASE_PATH, 'POST', data);
export const updateEvent = (id, data) => apiCall(`${BASE_PATH}/${id}`, 'PUT', data);
export const deleteEvent = (id) => apiCall(`${BASE_PATH}/${id}`, 'DELETE');
export const getUpcomingEvents = () => apiCall(`${BASE_PATH}/upcoming`);