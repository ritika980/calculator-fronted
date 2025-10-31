import axios from 'axios'

const base = import.meta.env.VITE_API_URL || 'http://localhost:4000/api'

const api = axios.create({
  baseURL: base,
  timeout: 5000,
})

export default api
