import WineCard from './WineCard'
import './WineList.css'

export default function WineList({ wines, onSelectWine, selectedWineId }) {
  if (wines.length === 0) {
    return (
      <div className="wine-list empty">
        <p className="empty-message">No wines added yet. Click "Add New Wine" to get started!</p>
      </div>
    )
  }

  return (
    <div className="wine-list">
      {wines.map(wine => (
        <WineCard
          key={wine.id}
          wine={wine}
          onSelect={onSelectWine}
          isSelected={wine.id === selectedWineId}
        />
      ))}
    </div>
  )
}
