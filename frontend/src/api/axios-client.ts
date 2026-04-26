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
