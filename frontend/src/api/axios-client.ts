import axios from "axios"
import { useAuthStore } from "../store/auth"

export const AxiosClient = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
})

AxiosClient.interceptors.request.use((config) => {
  const token = useAuthStore.getState().token
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

AxiosClient.interceptors.response.use(
  (response) => response,
  (error) => {
    // Check if error is 401 Unauthorized and not from login/signup routes
    if (
      error.response?.status === 401 &&
      error.config?.url &&
      !error.config.url.includes("/auth/login") &&
      !error.config.url.includes("/auth/signup")
    ) {
      useAuthStore.getState().logout()
      window.location.href = "/auth"
    }
    return Promise.reject(error)
  }
)
