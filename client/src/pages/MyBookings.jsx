
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

function MyBookings() {
  const [bookings, setBookings] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const fetchBookings = async () => {
      try {
        const token = localStorage.getItem('token')

        if (!token) {
          throw new Error('Please login to view your bookings.')
        }

        const response = await fetch(
          'http://localhost:5000/api/bookings/my-bookings',
          {
            headers: {
              Authorization: 'Bearer ' + token
            }
          }
        )

        const data = await response.json()

        if (!response.ok) {
          throw new Error(data.message || 'Unable to load bookings')
        }

        setBookings(data)
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    fetchBookings()
  }, [])

  if (loading) {
    return (
      <div style={{ textAlign: 'center', padding: '80px' }}>
        <h2>Loading your bookings...</h2>
      </div>
    )
  }

  return (
    <div style={{
      minHeight: '100vh',
      background: '#f8fafc',
      padding: '40px 20px'
    }}>
      <div style={{ maxWidth: '1000px', margin: 'auto' }}>
        <Link to="/" style={{
          color: '#0d9488',
          fontWeight: 'bold'
        }}>
          ← Back to Home
        </Link>

        <h1 style={{
          color: '#172554',
          marginTop: '25px',
          marginBottom: '25px',
          fontSize: '34px'
        }}>
          My Bookings
        </h1>

        {error ? (
          <p style={{ color: '#dc2626' }}>{error}</p>
        ) : bookings.length === 0 ? (
          <div style={{
            background: 'white',
            padding: '35px',
            borderRadius: '12px',
            textAlign: 'center'
          }}>
            <h2>No Bookings Yet</h2>
            <p style={{ color: '#64748b', margin: '15px 0' }}>
              Explore destinations and plan your next trip.
            </p>
            <Link to="/" style={{ color: '#0d9488', fontWeight: 'bold' }}>
              Explore Destinations
            </Link>
          </div>
        ) : (
          bookings.map((booking) => (
            <div
              key={booking._id}
              style={{
                background: 'white',
                border: '1px solid #e2e8f0',
                borderRadius: '14px',
                padding: '25px',
                marginBottom: '20px',
                boxShadow: '0 5px 18px rgba(0,0,0,0.05)'
              }}
            >
              <h2 style={{
                color: '#172554',
                marginBottom: '10px'
              }}>
                {booking.destination?.name || 'Destination unavailable'}
              </h2>

              <p style={{ color: '#64748b', marginBottom: '12px' }}>
                Country: {booking.destination?.country || 'N/A'}
              </p>

              <p style={{ marginBottom: '10px' }}>
                Travel Date: {new Date(booking.travelDate).toLocaleDateString('en-IN')}
              </p>

              <p style={{ marginBottom: '10px' }}>
                Number of People: {booking.numberOfPeople}
              </p>

              <h3 style={{
                color: '#0f766e',
                margin: '15px 0'
              }}>
                Total Price: ₹
                {Number(booking.totalPrice).toLocaleString('en-IN')}
              </h3>

              <p>
                Booking Status:{' '}
                <strong style={{
                  color:
                    booking.status === 'approved'
                      ? '#16a34a'
                      : booking.status === 'rejected'
                        ? '#dc2626'
                        : '#d97706',
                  textTransform: 'capitalize'
                }}>
                  {booking.status}
                </strong>
              </p>
            </div>
          ))
        )}
      </div>
    </div>
  )
}

export default MyBookings
