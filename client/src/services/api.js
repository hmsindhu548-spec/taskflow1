const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://127.0.0.1:5000/api'

export async function apiRequest(path, options = {}) {
  const token = localStorage.getItem('taskflow_token')
  const headers = {
    ...(options.body ? { 'Content-Type': 'application/json' } : {}),
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...options.headers,
  }

  const response = await fetch(`${API_BASE_URL}${path}`, { ...options, headers })
  if (response.status === 204) return null

  const body = await response.json().catch(() => ({}))
  if (!response.ok) throw new Error(body.message || 'Something went wrong.')
  return body
}
