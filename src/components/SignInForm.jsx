import { useState } from 'react'
import './SignInForm.css'

export default function SignInForm({ onSignIn }) {
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  })

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!formData.email.trim() || !formData.password.trim()) {
      alert('Please enter email and password')
      return
    }
    // For now, just simulate sign in
    localStorage.setItem('isLoggedIn', 'true')
    onSignIn()
  }

  return (
    <div className="signin-container">
      <div className="signin-form">
        <h2>🍷 Wine Mind</h2>
        <p>Sign in to manage your wine collection</p>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Email</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="your@email.com"
              required
            />
          </div>

          <div className="form-group">
            <label>Password</label>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Enter password"
              required
            />
          </div>

          <button type="submit" className="btn btn-primary">
            Sign In
          </button>
        </form>

        <p className="signup-link">
          Don't have an account? <a href="#" onClick={(e) => e.preventDefault()}>Sign up</a>
        </p>
      </div>
    </div>
  )
}