import { useEffect, useState } from 'react'
import AuthContext from './AuthContext.js'
import { apiRequest } from '../services/api.js'

function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(() => Boolean(localStorage.getItem('taskflow_token')))

  useEffect(() => {
    const token = localStorage.getItem('taskflow_token')
    if (!token) {
      return
    }

    apiRequest('/auth/me')
      .then(({ user: account }) => setUser(account))
      .catch(() => localStorage.removeItem('taskflow_token'))
      .finally(() => setLoading(false))
  }, [])

  async function register(values) {
    const result = await apiRequest('/auth/register', {
      method: 'POST',
      body: JSON.stringify(values),
    })
    localStorage.setItem('taskflow_token', result.token)
    setUser(result.user)
  }

  async function login(values) {
    const result = await apiRequest('/auth/login', {
      method: 'POST',
      body: JSON.stringify(values),
    })
    localStorage.setItem('taskflow_token', result.token)
    setUser(result.user)
  }

  function logout() {
    localStorage.removeItem('taskflow_token')
    setUser(null)
  }

  return (
    <AuthContext.Provider value={{ user, loading, register, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export default AuthProvider
