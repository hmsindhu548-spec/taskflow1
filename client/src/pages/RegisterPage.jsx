import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import Icon from '../components/Icon.jsx'
import useAuth from '../context/useAuth.js'

function RegisterPage() {
  const [message, setMessage] = useState('')
  const [busy, setBusy] = useState(false)
  const { register } = useAuth()
  const navigate = useNavigate()

  async function handleSubmit(event) {
    event.preventDefault()
    setBusy(true)
    setMessage('')
    try {
      const form = new FormData(event.currentTarget)
      await register({
        name: form.get('name'),
        email: form.get('email'),
        password: form.get('password'),
      })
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
          <span className="eyebrow">Start with a clear plan</span>
          <h1>Create your account</h1>
          <p>Make a little room for focused, meaningful work.</p>
          <form className="auth-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="name">Your name</label>
              <input autoComplete="name" className="field" id="name" name="name" placeholder="Jamie Doe" required maxLength={80} />
            </div>
            <div className="form-group">
              <label htmlFor="email">Email address</label>
              <input autoComplete="email" className="field" id="email" name="email" placeholder="you@example.com" required type="email" />
            </div>
            <div className="form-group">
              <label htmlFor="password">Password</label>
              <input autoComplete="new-password" className="field" id="password" name="password" placeholder="At least 8 characters" required minLength={8} type="password" />
            </div>
            <button className="button" disabled={busy} type="submit">{busy ? 'Creating account...' : 'Create account'}</button>
          </form>
          {message && <div className="auth-message" role="status">{message}</div>}
          <p className="auth-switch">Already have an account? <Link to="/login">Sign in</Link></p>
        </section>
      </main>
    </div>
  )
}

export default RegisterPage
