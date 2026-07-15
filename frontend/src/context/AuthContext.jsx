import React, { createContext, useContext, useState } from 'react'
import { login as loginRequest } from '../api/api'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [username, setUsername] = useState(localStorage.getItem('username'))
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const isAuthenticated = Boolean(localStorage.getItem('token'))

  async function login(user, pass) {
    setLoading(true)
    setError('')
    try {
      const res = await loginRequest(user, pass)
      localStorage.setItem('token', res.data.token)
      localStorage.setItem('username', res.data.username)
      setUsername(res.data.username)
      return true
    } catch (err) {
      const msg = err.response?.data?.messages?.[0] || 'Invalid username or password'
      setError(msg)
      return false
    } finally {
      setLoading(false)
    }
  }

  function logout() {
    localStorage.removeItem('token')
    localStorage.removeItem('username')
    setUsername(null)
  }

  return (
    <AuthContext.Provider value={{ username, isAuthenticated, login, logout, error, loading }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  return useContext(AuthContext)
}
