import './WineCard.css'

export default function WineCard({ wine, onSelect, isSelected }) {
  return (
    <div
      className={`wine-card ${isSelected ? 'selected' : ''}`}
      onClick={() => onSelect(wine)}
    >
      <div className="wine-card-header">
        <h3>{wine.name}</h3>
        <span className="wine-year">{wine.year}</span>
      </div>

      <div className="wine-card-body">
        <p className="wine-type">{wine.type}</p>
        {wine.region && <p className="wine-region">{wine.region}</p>}
      </div>

      <div className="wine-card-footer">
        {wine.rating && (
          <div className="wine-rating">
            <span className="stars">
              {'⭐'.repeat(wine.rating)}
            </span>
            <span className="rating-number">{wine.rating}/5</span>
          </div>
        )}
      </div>
    </div>
  )
}
