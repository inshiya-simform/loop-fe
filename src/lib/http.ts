import axios from 'axios'
import { toast } from 'react-toastify'

import { env } from '@/config/env'

export const http = axios.create({
  baseURL: env.VITE_API_URL || undefined,
  timeout: 15_000,
})

http.interceptors.response.use(
  (response) => response,
  (error) => {
    if (axios.isAxiosError(error) && !axios.isCancel(error)) {
      toast.error(error.response?.data?.message ?? error.message)
    }
    return Promise.reject(error)
  },
)
