import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import Icon from '../components/Icon.jsx'
import useAuth from '../context/useAuth.js'

function LoginPage() {
  const [message, setMessage] = useState('')
  const [busy, setBusy] = useState(false)
  const { login } = useAuth()
  const navigate = useNavigate()

  async function handleSubmit(event) {
    event.preventDefault()
    setBusy(true)
    setMessage('')
    try {
      const form = new FormData(event.currentTarget)
      await login({ email: form.get('email'), password: form.get('password') })
      navigate('/dashboard')
    } catch (error) {
      setMessage(error.message)
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="auth-page">
      <header className="auth-header">
        <Link className="brand" to="/">
          <span className="brand-mark"><Icon name="checklist" /></span>
          <span>TaskFlow</span>
        </Link>
        <Link className="text-link" to="/">Back to home</Link>
      </header>
      <main className="auth-wrap">
        <section className="auth-card">
          <span className="eyebrow">Welcome back</span>
          <h1>Sign in to TaskFlow</h1>
          <p>Pick up where you left off and keep your day moving.</p>
          <form className="auth-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="email">Email address</label>
              <input autoComplete="email" className="field" id="email" name="email" placeholder="you@example.com" required type="email" />
            </div>
            <div className="form-group">
              <label htmlFor="password">Password</label>
              <input autoComplete="current-password" className="field" id="password" name="password" placeholder="Enter your password" required type="password" />
            </div>
            <button className="button" disabled={busy} type="submit">{busy ? 'Signing in...' : 'Sign in'}</button>
          </form>
          {message && <div className="auth-message" role="status">{message}</div>}
          <p className="auth-switch">New to TaskFlow? <Link to="/register">Create an account</Link></p>
        </section>
      </main>
    </div>
  )
}

export default LoginPage
