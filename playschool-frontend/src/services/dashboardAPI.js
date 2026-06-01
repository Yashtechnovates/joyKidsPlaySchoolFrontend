// src/services/dashboardAPI.js
import apiClient from './apiClient';

export const dashboardAPI = {
  // Get all students count
  getStudentsCount: async () => {
    try {
      const response = await apiClient.get('/students');
      const students = response.data || response;
      return Array.isArray(students) ? students.length : 0;
    } catch (error) {
      console.error('Error fetching students count:', error);
      return 0;
    }
  },

  // Get all staff count
  getStaffCount: async () => {
    try {
      const response = await apiClient.get('/staff');
      const staff = response.data || response;
      return Array.isArray(staff) ? staff.length : 0;
    } catch (error) {
      console.error('Error fetching staff count:', error);
      return 0;
    }
  },

  // Get activities count (daily reports)
  getActivitiesCount: async () => {
    try {
      const response = await apiClient.get('/dailyreports');
      const reports = response.data || response;
      return Array.isArray(reports) ? reports.length : 0;
    } catch (error) {
      console.error('Error fetching activities count:', error);
      return 0;
    }
  },

  // Get all data at once
  getAllDashboardData: async () => {
    try {
      const [studentsCount, staffCount, activitiesCount] = await Promise.all([
        dashboardAPI.getStudentsCount(),
        dashboardAPI.getStaffCount(),
        dashboardAPI.getActivitiesCount()
      ]);
      
      return {
        studentsCount,
        staffCount,
        activitiesCount
      };
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
      return {
        studentsCount: 0,
        staffCount: 0,
        activitiesCount: 0
      };
    }
  }
};