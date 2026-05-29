import axios from "axios";
import { apiConfig } from "./apiConfig";

export const api = axios.create();

api.interceptors.request.use((config) => {
  const token = apiConfig.getToken();

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    if (error.response?.status !== 401 || originalRequest._retry) {
      return Promise.reject(error);
    }

    originalRequest._retry = true;

    const refreshResponse = await fetch("/api/auth/refresh", {
      method: "POST",
    });

    if (refreshResponse.status === 401) {
      apiConfig.onUnauthorized();
      return Promise.reject(error);
    }

    if (refreshResponse.ok) {
      const { accessToken } = await refreshResponse.json();
      apiConfig.setToken(accessToken);
      return api(originalRequest);
    }

    return Promise.reject(error);
  },
);
