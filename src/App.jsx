import Card from './Card'
import './App.css'

function App() {
  const cardData = [
    { id: 1, title: 'React Magic ✨' },
    { id: 2, title: 'Beautiful UI Design' },
    { id: 3, title: 'Interactive Cards' },
    { id: 4, title: 'Smooth Animations' },
    { id: 5, title: 'Gradient Colors' },
    { id: 6, title: 'Modern Web Apps' },
  ]

  return (
    <div className="app-container">
      <header className="app-header">
        <h1 className="app-title">React Card Gallery</h1>
        <p className="app-subtitle">Click to like your favorite cards</p>
      </header>

      <div className="cards-grid">
        {cardData.map((card) => (
          <Card key={card.id} title={card.title} />
        ))}
      </div>
    </div>
  )
}

export default App
