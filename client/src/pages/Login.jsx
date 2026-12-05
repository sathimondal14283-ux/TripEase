
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

function Login() {
  const navigate = useNavigate()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleLogin = async (e) => {
    e.preventDefault()
    setError('')

    try {
      setLoading(true)

      const response = await fetch('http://localhost:5000/api/auth/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ email, password })
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Login failed')
      }

      localStorage.setItem('token', data.token)
      localStorage.setItem('user', JSON.stringify(data.user))

      navigate('/')
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      padding: '20px',
      background: 'linear-gradient(135deg, #e6fffb, #eff6ff)'
    }}>
      <div style={{
        width: '100%',
        maxWidth: '430px',
        background: 'white',
        padding: '40px',
        borderRadius: '16px',
        boxShadow: '0 10px 35px rgba(0,0,0,0.10)'
      }}>
        <h1 style={{
          textAlign: 'center',
          color: '#172554',
          marginBottom: '8px'
        }}>
          Trip<span style={{ color: '#0d9488' }}>Ease.</span>
        </h1>

        <h2 style={{ textAlign: 'center', marginBottom: '10px' }}>
          Welcome Back
        </h2>

        <p style={{
          textAlign: 'center',
          color: '#64748b',
          marginBottom: '28px'
        }}>
          Login to continue your journey
        </p>

        <form onSubmit={handleLogin}>
          <label>Email Address</label>
          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            style={{
              width: '100%',
              padding: '13px',
              marginTop: '8px',
              marginBottom: '20px',
              border: '1px solid #cbd5e1',
              borderRadius: '8px'
            }}
          />

          <label>Password</label>
          <input
            type="password"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            style={{
              width: '100%',
              padding: '13px',
              marginTop: '8px',
              marginBottom: '22px',
              border: '1px solid #cbd5e1',
              borderRadius: '8px'
            }}
          />

          {error && (
            <p style={{
              color: '#dc2626',
              marginBottom: '15px'
            }}>
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            style={{
              width: '100%',
              padding: '14px',
              background: '#0d9488',
              color: 'white',
              borderRadius: '8px',
              fontWeight: 'bold'
            }}
          >
            {loading ? 'Logging in...' : 'Login'}
          </button>
        </form>

        <p style={{
          textAlign: 'center',
          marginTop: '22px',
          color: '#64748b'
        }}>
          Don't have an account?{' '}
          <Link to="/register" style={{ color: '#0d9488', fontWeight: 'bold' }}>
            Sign Up
          </Link>
        </p>

        <p style={{ textAlign: 'center', marginTop: '15px' }}>
          <Link to="/" style={{ color: '#64748b' }}>
            ← Back to Home
          </Link>
        </p>
      </div>
    </div>
  )
}

export default Login
