
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

function Register() {
  const navigate = useNavigate()

  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleRegister = async (e) => {
    e.preventDefault()
    setError('')

    try {
      setLoading(true)

      const response = await fetch('http://localhost:5000/api/auth/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ name, email, password })
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Registration failed')
      }

      alert('Registration successful! Please login.')
      navigate('/login')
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
        maxWidth: '450px',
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
          Create Account
        </h2>

        <p style={{
          textAlign: 'center',
          color: '#64748b',
          marginBottom: '28px'
        }}>
          Start planning your next journey
        </p>

        <form onSubmit={handleRegister}>
          <label>Full Name</label>
          <input
            type="text"
            placeholder="Enter your name"
            value={name}
            onChange={(e) => setName(e.target.value)}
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
            placeholder="Create a password (minimum 6 characters)"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            minLength="6"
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
            {loading ? 'Creating Account...' : 'Create Account'}
          </button>
        </form>

        <p style={{
          textAlign: 'center',
          marginTop: '22px',
          color: '#64748b'
        }}>
          Already have an account?{' '}
          <Link to="/login" style={{ color: '#0d9488', fontWeight: 'bold' }}>
            Login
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

export default Register
