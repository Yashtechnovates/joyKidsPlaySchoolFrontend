import { apiCall, createAPI } from './apiClient';

const BASE_PATH = '/playmaterial';

export const playMaterialAPI = {
  ...createAPI(BASE_PATH),
  
  // Additional custom methods
  getByCategory: (category) => apiCall(`${BASE_PATH}?category=${category}`),
  getIndoorGames: () => apiCall(`${BASE_PATH}?category=Indoor`),
  getOutdoorGames: () => apiCall(`${BASE_PATH}?category=Outdoor`),
};

// Individual exports
export const getAllPlayMaterials = () => apiCall(BASE_PATH);
export const getPlayMaterialById = (id) => apiCall(`${BASE_PATH}/${id}`);
export const createPlayMaterial = (data) => apiCall(BASE_PATH, 'POST', data);
export const updatePlayMaterial = (id, data) => apiCall(`${BASE_PATH}/${id}`, 'PUT', data);
export const deletePlayMaterial = (id) => apiCall(`${BASE_PATH}/${id}`, 'DELETE');
export const getIndoorGames = () => apiCall(`${BASE_PATH}?category=Indoor`);
export const getOutdoorGames = () => apiCall(`${BASE_PATH}?category=Outdoor`);