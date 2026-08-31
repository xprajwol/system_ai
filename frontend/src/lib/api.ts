/**
 * API client for communicating with the backend
 */

import axios, { AxiosInstance } from "axios";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

const api: AxiosInstance = axios.create({
  baseURL: `${API_URL}/api`,
  headers: {
    "Content-Type": "application/json",
  },
});

// Health and status
export const healthApi = {
  check: () => api.get("/health"),
  version: () => api.get("/version"),
};

// System monitoring
export const systemApi = {
  getStatus: () => api.get("/system-status"),
  getMetrics: () => api.get("/system/metrics"),
  getDiskPartitions: () => api.get("/system/disk-partitions"),
  getNetworkStats: () => api.get("/system/network-stats"),
  getProcess: (processId: number) => api.get(`/system/process/${processId}`),
};

// Task management
export const tasksApi = {
  list: () => api.get("/tasks"),
  create: (data: any) => api.post("/tasks", data),
  get: (taskId: string) => api.get(`/tasks/${taskId}`),
  update: (taskId: string, data: any) => api.put(`/tasks/${taskId}`, data),
  delete: (taskId: string) => api.delete(`/tasks/${taskId}`),
  execute: (taskId: string) => api.post(`/tasks/${taskId}/execute`),
  getLogs: (taskId: string) => api.get(`/tasks/${taskId}/logs`),
  getAllLogs: (limit: number = 100) => api.get(`/logs?limit=${limit}`),
};

export default api;
