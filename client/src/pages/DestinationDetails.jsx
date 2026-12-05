
import { useEffect, useState } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'

function DestinationDetails() {
  const { id } = useParams()
  const navigate = useNavigate()

  const [destination, setDestination] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [travelDate, setTravelDate] = useState('')
  const [numberOfPeople, setNumberOfPeople] = useState(1)
  const [bookingMessage, setBookingMessage] = useState('')
  const [bookingLoading, setBookingLoading] = useState(false)

  const today = new Date()
  const minDate = new Date(today.getTime() - today.getTimezoneOffset() * 60000)
    .toISOString()
    .split('T')[0]

  useEffect(() => {
    const fetchDestination = async () => {
      try {
        const response = await fetch(
          `http://localhost:5000/api/destinations/${id}`
        )

        if (!response.ok) {
          throw new Error('Destination not found')
        }

        const data = await response.json()
        setDestination(data)
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    fetchDestination()
  }, [id])

  const handleBooking = async (e) => {
    e.preventDefault()
    setBookingMessage('')

    const token = localStorage.getItem('token')

    if (!token) {
      alert('Please login before booking.')
      navigate('/login')
      return
    }

    if (!travelDate) {
      setBookingMessage('Please select your travel date.')
      return
    }

    try {
      setBookingLoading(true)

      const response = await fetch(
        'http://localhost:5000/api/bookings',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: 'Bearer ' + token
          },
          body: JSON.stringify({
            destinationId: id,
            travelDate,
            numberOfPeople: Number(numberOfPeople)
          })
        }
      )

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Booking failed')
      }

      setBookingMessage(
        'Booking request submitted successfully! Total: ₹' +
        Number(data.booking.totalPrice).toLocaleString('en-IN')
      )

      setTravelDate('')
      setNumberOfPeople(1)
    } catch (err) {
      setBookingMessage(err.message)
    } finally {
      setBookingLoading(false)
    }
  }

  if (loading) return <h2>Loading destination...</h2>
  if (error) return <h2>{error}</h2>
  if (!destination) return <h2>Destination not found.</h2>

  return (
    <div style={{
      minHeight: '100vh',
      background: '#f8fafc',
      padding: '35px 20px'
    }}>
      <div style={{ maxWidth: '1000px', margin: 'auto' }}>
        <Link to="/" style={{
          color: '#0d9488',
          fontWeight: 'bold'
        }}>
          ← Back to Home
        </Link>

        <div style={{
          background: 'white',
          marginTop: '20px',
          borderRadius: '16px',
          overflow: 'hidden',
          boxShadow: '0 8px 25px rgba(0,0,0,0.08)'
        }}>
          <img
            src={destination.image}
            alt={destination.name}
            style={{
              width: '100%',
              height: '380px',
              objectFit: 'cover'
            }}
          />

          <div style={{ padding: '30px' }}>
            <h1 style={{
              color: '#172554',
              fontSize: '36px',
              marginBottom: '8px'
            }}>
              {destination.name}
            </h1>

            <h3 style={{
              color: '#0d9488',
              marginBottom: '18px'
            }}>
              {destination.country}
            </h3>

            <p style={{
              color: '#475569',
              lineHeight: '1.8',
              marginBottom: '20px'
            }}>
              {destination.description}
            </p>

            <h2 style={{
              color: '#0f766e',
              marginBottom: '25px'
            }}>
              Starting from ₹{Number(destination.price).toLocaleString('en-IN')}
              {' '}per person
            </h2>

            <hr style={{
              border: 'none',
              borderTop: '1px solid #e2e8f0',
              marginBottom: '25px'
            }} />

            <h2 style={{
              color: '#172554',
              marginBottom: '20px'
            }}>
              Book Your Trip
            </h2>

            <form onSubmit={handleBooking}>
              <div style={{ marginBottom: '20px' }}>
                <label>Travel Date</label>
                <input
                  type="date"
                  min={minDate}
                  value={travelDate}
                  onChange={(e) => setTravelDate(e.target.value)}
                  required
                  style={{
                    display: 'block',
                    width: '100%',
                    maxWidth: '400px',
                    padding: '13px',
                    marginTop: '8px',
                    border: '1px solid #cbd5e1',
                    borderRadius: '8px'
                  }}
                />
              </div>

              <div style={{ marginBottom: '20px' }}>
                <label>Number of People</label>
                <input
                  type="number"
                  min="1"
                  max="20"
                  value={numberOfPeople}
                  onChange={(e) => setNumberOfPeople(e.target.value)}
                  required
                  style={{
                    display: 'block',
                    width: '100%',
                    maxWidth: '400px',
                    padding: '13px',
                    marginTop: '8px',
                    border: '1px solid #cbd5e1',
                    borderRadius: '8px'
                  }}
                />
              </div>

              <h3 style={{
                color: '#0f766e',
                marginBottom: '20px'
              }}>
                Total Price: ₹
                {(Number(destination.price) * Number(numberOfPeople))
                  .toLocaleString('en-IN')}
              </h3>

              <button
                type="submit"
                disabled={bookingLoading}
                style={{
                  padding: '14px 28px',
                  background: '#0d9488',
                  color: 'white',
                  borderRadius: '8px',
                  fontWeight: 'bold'
                }}
              >
                {bookingLoading ? 'Submitting...' : 'Book Now'}
              </button>
            </form>

            {bookingMessage && (
              <p style={{
                marginTop: '20px',
                padding: '14px',
                background: '#e6fffb',
                color: '#0f766e',
                borderRadius: '8px',
                fontWeight: 'bold'
              }}>
                {bookingMessage}
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default DestinationDetails
