import { apiCall } from './apiClient';

const BASE_PATH = '/syllabus';

export const syllabusAPI = {
  getAll: async () => {
    return apiCall(BASE_PATH, 'GET');
  },
  getByGrade: async (grade) => {
    return apiCall(`${BASE_PATH}/${grade}`, 'GET');
  },
};