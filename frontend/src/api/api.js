import axios from 'axios'

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080/api'

const api = axios.create({ baseURL: API_BASE_URL })

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

api.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err.response?.status === 401) {
      localStorage.removeItem('token')
      localStorage.removeItem('username')
      window.location.href = '/login'
    }
    return Promise.reject(err)
  }
)

export const login = (username, password) =>
  api.post('/auth/login', { username, password })

export const getEquipment = (q) =>
  api.get('/equipment', { params: q ? { q } : {} })

export const addEquipment = (payload) => api.post('/equipment', payload)

export const getEmployees = () => api.get('/employees')

export const addEmployee = (payload) => api.post('/employees', payload)

export const assignEquipment = (payload) => api.post('/assignments', payload)

export const returnEquipment = (assignmentId, notes) =>
  api.post(`/assignments/${assignmentId}/return`, { notes })

export const getHistory = () => api.get('/assignments')

export default api
