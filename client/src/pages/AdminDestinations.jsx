
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

function AdminDestinations() {
  const [destinations, setDestinations] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [message, setMessage] = useState('')
  const [editingId, setEditingId] = useState(null)

  const [formData, setFormData] = useState({
    name: '',
    country: '',
    description: '',
    price: '',
    image: ''
  })

  const token = localStorage.getItem('token')

  const fetchDestinations = async () => {
    try {
      const response = await fetch(
        'http://localhost:5000/api/destinations'
      )

      const data = await response.json()

      if (!response.ok) {
        throw new Error('Unable to load destinations')
      }

      setDestinations(data)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchDestinations()
  }, [])

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setMessage('')
    setError('')

    try {
      const url = editingId
        ? `http://localhost:5000/api/destinations/${editingId}`
        : 'http://localhost:5000/api/destinations'

      const response = await fetch(url, {
        method: editingId ? 'PUT' : 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: 'Bearer ' + token
        },
        body: JSON.stringify({
          ...formData,
          price: Number(formData.price)
        })
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Operation failed')
      }

      setMessage(
        editingId
          ? 'Destination updated successfully!'
          : 'Destination added successfully!'
      )

      setFormData({
        name: '',
        country: '',
        description: '',
        price: '',
        image: ''
      })

      setEditingId(null)
      fetchDestinations()
    } catch (err) {
      setError(err.message)
    }
  }

  const handleEdit = (place) => {
    setEditingId(place._id)

    setFormData({
      name: place.name,
      country: place.country,
      description: place.description,
      price: place.price,
      image: place.image
    })

    setMessage('')
    setError('')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      'Are you sure you want to delete this destination?'
    )

    if (!confirmed) return

    try {
      const response = await fetch(
        `http://localhost:5000/api/destinations/${id}`,
        {
          method: 'DELETE',
          headers: {
            Authorization: 'Bearer ' + token
          }
        }
      )

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Delete failed')
      }

      setMessage('Destination deleted successfully!')
      fetchDestinations()
    } catch (err) {
      setError(err.message)
    }
  }

  const cancelEdit = () => {
    setEditingId(null)
    setFormData({
      name: '',
      country: '',
      description: '',
      price: '',
      image: ''
    })
    setMessage('')
    setError('')
  }

  return (
    <div style={{
      padding: '30px',
      maxWidth: '1100px',
      margin: 'auto'
    }}>
      <Link to="/">← Back to Home</Link>

      <h1>Manage Destinations</h1>

      <h2>{editingId ? 'Edit Destination' : 'Add New Destination'}</h2>

      <form onSubmit={handleSubmit}>
        <div style={{ display: 'grid', gap: '12px', maxWidth: '600px' }}>
          <input
            name="name"
            placeholder="Destination Name"
            value={formData.name}
            onChange={handleChange}
            required
          />

          <input
            name="country"
            placeholder="Country / State"
            value={formData.country}
            onChange={handleChange}
            required
          />

          <textarea
            name="description"
            placeholder="Destination Description"
            value={formData.description}
            onChange={handleChange}
            required
          />

          <input
            name="price"
            type="number"
            min="1"
            placeholder="Price"
            value={formData.price}
            onChange={handleChange}
            required
          />

          <input
            name="image"
            type="url"
            placeholder="Image URL"
            value={formData.image}
            onChange={handleChange}
            required
          />

          <button type="submit">
            {editingId ? 'Update Destination' : 'Add Destination'}
          </button>

          {editingId && (
            <button type="button" onClick={cancelEdit}>
              Cancel Edit
            </button>
          )}
        </div>
      </form>

      {message && <p style={{ color: 'green' }}>{message}</p>}
      {error && <p style={{ color: 'red' }}>{error}</p>}

      <hr />

      <h2>All Destinations ({destinations.length})</h2>

      {loading ? (
        <p>Loading destinations...</p>
      ) : destinations.length === 0 ? (
        <p>No destinations found.</p>
      ) : (
        destinations.map((place) => (
          <div
            key={place._id}
            style={{
              border: '1px solid #ddd',
              borderRadius: '10px',
              padding: '15px',
              marginBottom: '15px'
            }}
          >
            <h3>{place.name}</h3>
            <p>{place.country}</p>
            <p>Price: ₹{Number(place.price).toLocaleString('en-IN')}</p>

            <button onClick={() => handleEdit(place)}>
              Edit
            </button>

            {' '}

            <button onClick={() => handleDelete(place._id)}>
              Delete
            </button>
          </div>
        ))
      )}
    </div>
  )
}

export default AdminDestinations
