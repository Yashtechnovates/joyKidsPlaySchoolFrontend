// src/services/index.js
// Central export file for all API services

export { dailyReportAPI } from './dailyReportAPI';
export { studentAPI } from './studentAPI';
export { staffAPI } from './staffAPI';
export { eventAPI } from './eventAPI';
export { infrastructureAPI } from './infrastructureAPI';
export { playMaterialAPI } from './playMaterialAPI';

// Export individual functions for more granular imports
export * as dailyReportAPIExports from './dailyReportAPI';
export * as studentAPIExports from './studentAPI';
export * as staffAPIExports from './staffAPI';
export * as eventAPIExports from './eventAPI';
export * as infrastructureAPIExports from './infrastructureAPI';
export * as playMaterialAPIExports from './playMaterialAPI';