import './WineDetail.css'

export default function WineDetail({ wine, onEdit, onDelete, onClose }) {
  return (
    <div className="wine-detail">
      <div className="detail-header">
        <h2>{wine.name}</h2>
        <button className="close-btn" onClick={onClose}>✕</button>
      </div>

      <div className="detail-content">
        <div className="detail-row">
          <label>Year</label>
          <span>{wine.year}</span>
        </div>

        <div className="detail-row">
          <label>Type</label>
          <span>{wine.type}</span>
        </div>

        {wine.region && (
          <div className="detail-row">
            <label>Region</label>
            <span>{wine.region}</span>
          </div>
        )}

        {wine.producer && (
          <div className="detail-row">
            <label>Producer</label>
            <span>{wine.producer}</span>
          </div>
        )}

        {wine.rating && (
          <div className="detail-row">
            <label>Rating</label>
            <span className="rating-display">
              {'⭐'.repeat(wine.rating)} {wine.rating}/5
            </span>
          </div>
        )}

        {wine.tasted && (
          <div className="detail-row">
            <label>Tasted</label>
            <span>{wine.tasted}</span>
          </div>
        )}

        {wine.price && (
          <div className="detail-row">
            <label>Price</label>
            <span>${wine.price}</span>
          </div>
        )}

        {wine.notes && (
          <div className="detail-row">
            <label>Notes</label>
            <p className="notes-text">{wine.notes}</p>
          </div>
        )}

        {wine.pairing && (
          <div className="detail-row">
            <label>Food Pairing</label>
            <p className="notes-text">{wine.pairing}</p>
          </div>
        )}

        {wine.flavor && (
          <div className="detail-row">
            <label>Flavor Profile</label>
            <p className="notes-text">{wine.flavor}</p>
          </div>
        )}

        <div className="detail-row">
          <label>Added</label>
          <span>{wine.dateAdded}</span>
        </div>
      </div>

      <div className="detail-actions">
        <button className="btn btn-edit" onClick={() => onEdit(wine)}>
          ✏️ Edit
        </button>
        <button
          className="btn btn-delete"
          onClick={() => {
            if (confirm(`Delete ${wine.name}?`)) {
              onDelete(wine.id)
            }
          }}
        >
          🗑️ Delete
        </button>
      </div>
    </div>
  )
}
