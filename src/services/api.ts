
// services/api.js - Base configuration
import axios from "axios"
import type {  AxiosInstance,
  InternalAxiosRequestConfig,
    AxiosResponse,
  AxiosError} from "axios"

import type { ApiError } from "@/types";




const api: AxiosInstance = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:3001",
  timeout: 10000,
});



// ✅ Request interceptor
api.interceptors.request.use(
  (config: InternalAxiosRequestConfig):  InternalAxiosRequestConfig => {
    const token = localStorage.getItem("authToken");
    if (token && config.headers) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error: AxiosError): Promise<never> => {
    return Promise.reject(error);
  }
);

// ✅ Response interceptor
api.interceptors.response.use(
  (response: AxiosResponse): AxiosResponse => response,
  (error: AxiosError): Promise<never> => {
    if (error.response?.status === 401) {
      window.location.href = "/login";
    }

    const apiError: ApiError = {
      status: error.response?.status || 500,
      message: error.message || "Unknown error occurred",
    };

    return Promise.reject(apiError);
  }
);

export default api;
