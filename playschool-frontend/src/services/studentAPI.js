// import { apiCall, createAPI } from './apiClient';

// const BASE_PATH = '/students';

// export const studentAPI = {
//   ...createAPI(BASE_PATH),
  
//   // Additional custom methods
//   getByClass: (className) => apiCall(`${BASE_PATH}?class=${className}`),
//   getByAttendanceRange: (min, max) => apiCall(`${BASE_PATH}/attendance?min=${min}&max=${max}`),
//   getTopPerformers: (limit = 10) => apiCall(`${BASE_PATH}/top-performers?limit=${limit}`),
//   updateAttendance: (id, attendance) => apiCall(`${BASE_PATH}/${id}/attendance`, 'PATCH', { attendance }),
//   create: (data) => apiCall(BASE_PATH, 'POST', data),  // Add this for enrollment
// };

// // Individual exports
// export const getAllStudents = () => apiCall(BASE_PATH);
// export const getStudentById = (id) => apiCall(`${BASE_PATH}/${id}`);
// export const createStudent = (data) => apiCall(BASE_PATH, 'POST', data);
// export const updateStudent = (id, data) => apiCall(`${BASE_PATH}/${id}`, 'PUT', data);
// export const deleteStudent = (id) => apiCall(`${BASE_PATH}/${id}`, 'DELETE');
// export const getStudentsByClass = (className) => apiCall(`${BASE_PATH}?class=${className}`);

import { apiCall, createAPI } from './apiClient';

const BASE_PATH = '/students';

export const studentAPI = {
  ...createAPI(BASE_PATH),
  
  // Additional custom methods
  getByClass: (className) => apiCall(`${BASE_PATH}?class=${className}`),
  getByAttendanceRange: (min, max) => apiCall(`${BASE_PATH}/attendance?min=${min}&max=${max}`),
  getTopPerformers: (limit = 10) => apiCall(`${BASE_PATH}/top-performers?limit=${limit}`),
  updateAttendance: (id, attendance) => apiCall(`${BASE_PATH}/${id}/attendance`, 'PATCH', { attendance }),
  create: (data) => apiCall(BASE_PATH, 'POST', data),  // Add this for enrollment
};

// Individual exports
export const getAllStudents = () => apiCall(BASE_PATH);
export const getStudentById = (id) => apiCall(`${BASE_PATH}/${id}`);
export const createStudent = (data) => apiCall(BASE_PATH, 'POST', data);
export const updateStudent = (id, data) => apiCall(`${BASE_PATH}/${id}`, 'PUT', data);
export const deleteStudent = (id) => apiCall(`${BASE_PATH}/${id}`, 'DELETE');
export const getStudentsByClass = (className) => apiCall(`${BASE_PATH}?class=${className}`);