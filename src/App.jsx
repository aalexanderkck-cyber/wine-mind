import { useState, useEffect } from 'react'
import './App.css'
import WineList from './components/WineList'
import WineDetail from './components/WineDetail'
import AddWineForm from './components/AddWineForm'
import SignInForm from './components/SignInForm'

function App() {
  const [wines, setWines] = useState([])
  const [selectedWine, setSelectedWine] = useState(null)
  const [showForm, setShowForm] = useState(false)
  const [editingWine, setEditingWine] = useState(null)
  const [isLoggedIn, setIsLoggedIn] = useState(false)

  // Check login status on mount
  useEffect(() => {
    const loggedIn = localStorage.getItem('isLoggedIn') === 'true'
    setIsLoggedIn(loggedIn)
  }, [])

  // Load wines from localStorage on mount
  useEffect(() => {
    const savedWines = localStorage.getItem('wines')
    if (savedWines) {
      try {
        setWines(JSON.parse(savedWines))
      } catch (e) {
        console.error('Failed to load wines', e)
      }
    }
  }, [])

  // Save wines to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem('wines', JSON.stringify(wines))
  }, [wines])

  const handleAddWine = (wineData) => {
    const newWine = {
      ...wineData,
      id: Date.now(),
      dateAdded: new Date().toLocaleDateString()
    }
    setWines([...wines, newWine])
    setShowForm(false)
  }

  const handleUpdateWine = (wineData) => {
    setWines(wines.map(wine =>
      wine.id === editingWine.id ? { ...wine, ...wineData } : wine
    ))
    setEditingWine(null)
    setSelectedWine(null)
  }

  const handleDeleteWine = (id) => {
    setWines(wines.filter(wine => wine.id !== id))
    setSelectedWine(null)
  }

  const handleSignOut = () => {
    localStorage.removeItem('isLoggedIn')
    setIsLoggedIn(false)
  }

  const handleSelectWine = (wine) => {
    setSelectedWine(wine)
    setShowForm(false)
  }

  const handleEditWine = (wine) => {
    setEditingWine(wine)
    setShowForm(true)
  }

  if (!isLoggedIn) {
    return <SignInForm onSignIn={() => setIsLoggedIn(true)} />
  }

  return (
    <div className="app">
      <header className="app-header">
        <div className="title">
          <h1>🍷 Wine Mind - Pokédex Edition</h1>
          <p>Discover and track wines you've tasted</p>
        </div>
        <button className="signout-btn" onClick={handleSignOut}>Sign Out</button>
      </header>

      <main className="app-container">
        <div className="sidebar">
          {selectedWine ? (
            <WineDetail
              wine={selectedWine}
              onEdit={handleEditWine}
              onDelete={handleDeleteWine}
              onClose={() => setSelectedWine(null)}
            />
          ) : showForm ? (
            <AddWineForm
              wine={editingWine}
              onSubmit={editingWine ? handleUpdateWine : handleAddWine}
              onCancel={() => {
                setShowForm(false)
                setEditingWine(null)
              }}
            />
          ) : (
            <div className="sidebar-info">
              <button className="add-wine-btn" onClick={() => setShowForm(true)}>
                + Add New Wine
              </button>
              <div className="stats">
                <p>Total wines: <strong>{wines.length}</strong></p>
              </div>
            </div>
          )}
        </div>

        <div className="main-content">
          <WineList
            wines={wines}
            onSelectWine={handleSelectWine}
            selectedWineId={selectedWine?.id}
          />
        </div>
      </main>
    </div>
  )
}

export default App
