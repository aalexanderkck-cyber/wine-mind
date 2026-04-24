import { useState } from 'react'
import './AddWineForm.css'

export default function AddWineForm({ wine, onSubmit, onCancel }) {
  const [formData, setFormData] = useState(wine ? {
    name: wine.name || '',
    year: wine.year || new Date().getFullYear(),
    type: wine.type || 'Red',
    region: wine.region || '',
    producer: wine.producer || '',
    rating: wine.rating || 0,
    tasted: wine.tasted || new Date().toISOString().split('T')[0],
    price: wine.price || '',
    notes: wine.notes || '',
    pairing: wine.pairing || '',
    flavor: wine.flavor || ''
  } : {
    name: '',
    year: new Date().getFullYear(),
    type: 'Red',
    region: '',
    producer: '',
    rating: 0,
    tasted: new Date().toISOString().split('T')[0],
    price: '',
    notes: '',
    pairing: '',
    flavor: ''
  })

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: name === 'year' || name === 'rating' ? parseInt(value) || 0 : value
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!formData.name.trim()) {
      alert('Please enter wine name')
      return
    }
    onSubmit(formData)
  }

  return (
    <div className="wine-form">
      <h2>{wine ? 'Edit Wine' : 'Add New Wine'}</h2>

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Wine Name *</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="e.g., Chateau Margaux"
            required
          />
        </div>

        <div className="form-row">
          <div className="form-group">
            <label>Year</label>
            <input
              type="number"
              name="year"
              value={formData.year}
              onChange={handleChange}
              min="1900"
              max={new Date().getFullYear()}
            />
          </div>

          <div className="form-group">
            <label>Type</label>
            <select name="type" value={formData.type} onChange={handleChange}>
              <option value="Red">Red</option>
              <option value="White">White</option>
              <option value="Rosé">Rosé</option>
              <option value="Sparkling">Sparkling</option>
              <option value="Dessert">Dessert</option>
              <option value="Fortified">Fortified</option>
            </select>
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label>Region</label>
            <input
              type="text"
              name="region"
              value={formData.region}
              onChange={handleChange}
              placeholder="e.g., Bordeaux, Napa Valley"
            />
          </div>

          <div className="form-group">
            <label>Producer</label>
            <input
              type="text"
              name="producer"
              value={formData.producer}
              onChange={handleChange}
              placeholder="Winery name"
            />
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label>Rating</label>
            <select name="rating" value={formData.rating} onChange={handleChange}>
              <option value="0">Not rated</option>
              <option value="1">⭐ 1/5</option>
              <option value="2">⭐⭐ 2/5</option>
              <option value="3">⭐⭐⭐ 3/5</option>
              <option value="4">⭐⭐⭐⭐ 4/5</option>
              <option value="5">⭐⭐⭐⭐⭐ 5/5</option>
            </select>
          </div>

          <div className="form-group">
            <label>Date Tasted</label>
            <input
              type="date"
              name="tasted"
              value={formData.tasted}
              onChange={handleChange}
            />
          </div>
        </div>

        <div className="form-group">
          <label>Price</label>
          <input
            type="number"
            name="price"
            value={formData.price}
            onChange={handleChange}
            placeholder="0.00"
            step="0.01"
            min="0"
          />
        </div>

        <div className="form-group">
          <label>Flavor Profile</label>
          <textarea
            name="flavor"
            value={formData.flavor}
            onChange={handleChange}
            placeholder="e.g., Blackberry, oak, chocolate"
            rows="2"
          />
        </div>

        <div className="form-group">
          <label>Food Pairing</label>
          <textarea
            name="pairing"
            value={formData.pairing}
            onChange={handleChange}
            placeholder="e.g., Grilled steak, aged cheese"
            rows="2"
          />
        </div>

        <div className="form-group">
          <label>Notes</label>
          <textarea
            name="notes"
            value={formData.notes}
            onChange={handleChange}
            placeholder="Additional tasting notes..."
            rows="3"
          />
        </div>

        <div className="form-actions">
          <button type="submit" className="btn btn-primary">
            {wine ? '💾 Update Wine' : '➕ Add Wine'}
          </button>
          <button type="button" className="btn btn-secondary" onClick={onCancel}>
            Cancel
          </button>
        </div>
      </form>
    </div>
  )
}
