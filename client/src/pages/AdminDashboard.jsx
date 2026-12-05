
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

function AdminDashboard() {
  const [bookings, setBookings] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const fetchBookings = async () => {
    try {
      const token = localStorage.getItem('token')

      const response = await fetch(
        'http://localhost:5000/api/bookings/all',
        {
          headers: {
            Authorization: 'Bearer ' + token
          }
        }
      )

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Failed to load bookings')
      }

      setBookings(data)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchBookings()
  }, [])

  const updateStatus = async (id, status) => {
    try {
      const response = await fetch(
        `http://localhost:5000/api/bookings/${id}/status`,
        {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
            Authorization: 'Bearer ' + localStorage.getItem('token')
          },
          body: JSON.stringify({ status })
        }
      )

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Status update failed')
      }

      setBookings((previous) =>
        previous.map((booking) =>
          booking._id === id ? data.booking : booking
        )
      )
    } catch (err) {
      alert(err.message)
    }
  }

  if (loading) {
    return (
      <div style={{ textAlign: 'center', padding: '80px' }}>
        <h2>Loading bookings...</h2>
      </div>
    )
  }

  const approvedCount = bookings.filter(
    (booking) => booking.status === 'approved'
  ).length

  const pendingCount = bookings.filter(
    (booking) => booking.status === 'pending'
  ).length

  const rejectedCount = bookings.filter(
    (booking) => booking.status === 'rejected'
  ).length

  return (
    <div style={{
      minHeight: '100vh',
      background: '#f8fafc',
      padding: '35px 20px'
    }}>
      <div style={{ maxWidth: '1100px', margin: 'auto' }}>
        <Link to="/" style={{
          color: '#0d9488',
          fontWeight: 'bold'
        }}>
          ← Back to Home
        </Link>

        <h1 style={{
          color: '#172554',
          fontSize: '34px',
          marginTop: '25px',
          marginBottom: '8px'
        }}>
          Admin Dashboard
        </h1>

        <p style={{ color: '#64748b', marginBottom: '25px' }}>
          Manage customer bookings and travel requests.
        </p>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
          gap: '18px',
          marginBottom: '35px'
        }}>
          {[
            { title: 'Total Bookings', value: bookings.length, color: '#172554' },
            { title: 'Pending', value: pendingCount, color: '#d97706' },
            { title: 'Approved', value: approvedCount, color: '#16a34a' },
            { title: 'Rejected', value: rejectedCount, color: '#dc2626' }
          ].map((item) => (
            <div key={item.title} style={{
              background: 'white',
              padding: '22px',
              borderRadius: '12px',
              boxShadow: '0 4px 15px rgba(0,0,0,0.05)'
            }}>
              <p style={{ color: '#64748b', marginBottom: '10px' }}>
                {item.title}
              </p>

              <h2 style={{
                fontSize: '30px',
                color: item.color
              }}>
                {item.value}
              </h2>
            </div>
          ))}
        </div>

        <h2 style={{
          color: '#172554',
          marginBottom: '20px'
        }}>
          All Bookings
        </h2>

        {error ? (
          <p style={{ color: '#dc2626' }}>{error}</p>
        ) : bookings.length === 0 ? (
          <div style={{
            background: 'white',
            padding: '30px',
            borderRadius: '12px'
          }}>
            No bookings found.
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
              <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                flexWrap: 'wrap',
                gap: '12px'
              }}>
                <h2 style={{ color: '#172554' }}>
                  {booking.destination?.name || 'Destination unavailable'}
                </h2>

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
              </div>

              <hr style={{
                border: 'none',
                borderTop: '1px solid #e2e8f0',
                margin: '18px 0'
              }} />

              <p style={{ marginBottom: '10px' }}>
                <strong>Customer:</strong> {booking.user?.name || 'N/A'}
              </p>

              <p style={{ marginBottom: '10px' }}>
                <strong>Email:</strong> {booking.user?.email || 'N/A'}
              </p>

              <p style={{ marginBottom: '10px' }}>
                <strong>Travel Date:</strong>{' '}
                {new Date(booking.travelDate).toLocaleDateString('en-IN')}
              </p>

              <p style={{ marginBottom: '10px' }}>
                <strong>People:</strong> {booking.numberOfPeople}
              </p>

              <h3 style={{
                color: '#0f766e',
                margin: '18px 0'
              }}>
                Total: ₹{Number(booking.totalPrice).toLocaleString('en-IN')}
              </h3>

              <div style={{
                display: 'flex',
                gap: '10px',
                flexWrap: 'wrap'
              }}>
                <button
                  onClick={() => updateStatus(booking._id, 'approved')}
                  disabled={booking.status === 'approved'}
                  style={{
                    padding: '11px 20px',
                    background: booking.status === 'approved' ? '#bbf7d0' : '#16a34a',
                    color: 'white',
                    borderRadius: '7px',
                    fontWeight: 'bold',
                    opacity: booking.status === 'approved' ? 0.6 : 1
                  }}
                >
                  Approve
                </button>

                <button
                  onClick={() => updateStatus(booking._id, 'rejected')}
                  disabled={booking.status === 'rejected'}
                  style={{
                    padding: '11px 20px',
                    background: booking.status === 'rejected' ? '#fecaca' : '#dc2626',
                    color: 'white',
                    borderRadius: '7px',
                    fontWeight: 'bold',
                    opacity: booking.status === 'rejected' ? 0.6 : 1
                  }}
                >
                  Reject
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  )
}

export default AdminDashboard
