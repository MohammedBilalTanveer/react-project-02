import { useState } from 'react'
import './Card.css'

function Card({ title }) {
  const [isLiked, setIsLiked] = useState(false)

  const toggleLike = () => {
    setIsLiked(!isLiked)
  }

  return (
    <div className={`card-container ${isLiked ? 'liked' : ''}`}>
      <div className="card-inner">
        <div className="card-content">
          <h2 className="card-title">{title}</h2>
          
          <div className="card-status">
            <span className={`status-badge ${isLiked ? 'liked' : 'not-liked'}`}>
              {isLiked ? '❤️ Liked' : '🤍 Not Liked'}
            </span>
          </div>

          <button 
            className={`like-button ${isLiked ? 'active' : ''}`}
            onClick={toggleLike}
          >
            <span className="heart-icon">
              {isLiked ? '❤️' : '🤍'}
            </span>
            <span className="button-text">
              {isLiked ? 'Unlike' : 'Like'}
            </span>
          </button>
        </div>
      </div>
      
      {isLiked && <div className="sparkle"></div>}
    </div>
  )
}

export default Card
