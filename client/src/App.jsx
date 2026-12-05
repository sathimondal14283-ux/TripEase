
import { Routes, Route, Link, useNavigate } from 'react-router-dom'
import { useState, useEffect } from 'react'
import Login from './pages/Login'
import Register from './pages/Register'
import DestinationDetails from './pages/DestinationDetails'
import MyBookings from './pages/MyBookings'
import AdminDashboard from './pages/AdminDashboard'
import AdminDestinations from './pages/AdminDestinations'
import './App.css'

function Home() {
  const navigate = useNavigate()

  const [user, setUser] = useState(null)
  const [destinations, setDestinations] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [searchTerm, setSearchTerm] = useState('')

  useEffect(() => {
    const savedUser = localStorage.getItem('user')

    if (savedUser) {
      setUser(JSON.parse(savedUser))
    }
  }, [])

  useEffect(() => {
    const fetchDestinations = async () => {
      try {
        const response = await fetch(
          'http://localhost:5000/api/destinations'
        )

        if (!response.ok) {
          throw new Error('Failed to load destinations')
        }

        const data = await response.json()
        setDestinations(data)
      } catch (error) {
        setError('Unable to load destinations. Please try again.')
      } finally {
        setLoading(false)
      }
    }

    fetchDestinations()
  }, [])

  const handleLogout = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    setUser(null)
    navigate('/login')
  }

  const filteredDestinations = destinations.filter((place) =>
    place.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    place.country.toLowerCase().includes(searchTerm.toLowerCase())
  )

  return (
    <div className="app">
      <nav className="navbar">
        <h2 className="logo">Trip<span>Ease.</span></h2>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#destinations">Destinations</a>
          <a href="#about">About</a>
        </div>

        <div className="nav-buttons">
          {user ? (
            <>
              <span>Welcome, {user.name}</span>

              <Link to="/my-bookings">
                <button className="login-btn">My Bookings</button>
              </Link>

              {user.role === 'admin' && (
                <>
                  <Link to="/admin">
                    <button className="login-btn">Admin Dashboard</button>
                  </Link>

                  <Link to="/admin-destinations">
                    <button className="login-btn">Manage Destinations</button>
                  </Link>
                </>
              )}

              <button className="login-btn" onClick={handleLogout}>
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login">
                <button className="login-btn">Login</button>
              </Link>

              <Link to="/register">
                <button className="signup-btn">Sign Up</button>
              </Link>
            </>
          )}
        </div>
      </nav>

      <section className="hero" id="home">
        <div className="hero-content">
          <p className="welcome">EXPLORE THE WORLD WITH TRIPEASE</p>

          <h1>Your Journey<br />Begins Here.</h1>

          <p className="hero-description">
            Discover beautiful destinations, plan your perfect trip
            and create memories that last forever.
          </p>

          <a href="#destinations" className="explore-btn">
            Explore Destinations →
          </a>
        </div>
      </section>

      <section className="search-section">
        <div>
          <h3>Where do you want to go?</h3>
          <p>Find your next adventure</p>
        </div>

        <input
          type="text"
          placeholder="Search destination..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />

        <button
          onClick={() =>
            document.getElementById('destinations').scrollIntoView({
              behavior: 'smooth'
            })
          }
        >
          Search
        </button>
      </section>

      <section className="destinations" id="destinations">
        <div className="section-heading">
          <div>
            <p className="small-heading">EXPLORE PLACES</p>
            <h2>Popular Destinations</h2>
          </div>

          <p>Discover places worth visiting</p>
        </div>

        <div className="destination-grid">
          {loading ? (
            <p>Loading destinations...</p>
          ) : error ? (
            <p>{error}</p>
          ) : filteredDestinations.length === 0 ? (
            <p>No destinations found.</p>
          ) : (
            filteredDestinations.map((place) => (
              <div className="destination-card" key={place._id}>
                <img src={place.image} alt={place.name} />

                <div className="card-content">
                  <h3>{place.name}</h3>
                  <p>{place.country}</p>

                  <div className="card-bottom">
                    <span>
                      From ₹{Number(place.price).toLocaleString('en-IN')}
                    </span>

                    <button
                      onClick={() =>
                        navigate(`/destinations/${place._id}`)
                      }
                    >
                      View Details →
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </section>

      <section className="about-section" id="about">
        <h2>Travel More. Worry Less.</h2>

        <p>
          TripEase helps you discover destinations, organize itineraries
          and manage your travel bookings in one place.
        </p>
      </section>

      <footer>
        <h2 className="logo">Trip<span>Ease.</span></h2>
        <p>© 2026 TripEase. Plan your journey with ease.</p>
      </footer>
    </div>
  )
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route
        path="/destinations/:id"
        element={<DestinationDetails />}
      />
      <Route path="/my-bookings" element={<MyBookings />} />
      <Route path="/admin" element={<AdminDashboard />} />
      <Route
        path="/admin-destinations"
        element={<AdminDestinations />}
      />
    </Routes>
  )
}

export default App
