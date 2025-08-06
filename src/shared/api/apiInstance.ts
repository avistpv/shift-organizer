import axios from 'axios'

const BASE_API_URL =
  import.meta.env.MODE === 'production'
    ? import.meta.env.VITE_PROXY_API_URL || 'http://localhost:3003'
    : 'http://localhost:3003'

console.log('ENV VARS', import.meta.env)

const api = axios.create({
  baseURL: BASE_API_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
})

export default api
