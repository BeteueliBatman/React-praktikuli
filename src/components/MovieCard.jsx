import { useApp } from '../context/AppContext'
import './MovieCard.css'

export default function MovieCard({ movie }) {
  const { bookmarks, toggleBookmark } = useApp()
  const saved = bookmarks.includes(movie.title)

  return (
    <div className="movie-card">
      <div className="movie-img-wrap">
        <img src={movie.thumbnail.regular.medium} alt={movie.title} />
        <button
          type="button"
          className={saved ? 'bookmark-btn saved' : 'bookmark-btn'}
          onClick={() => toggleBookmark(movie.title)}
        >
          <svg width="12" height="14">
            <use href="/app-icons.svg#bookmark" />
          </svg>
        </button>
      </div>
      <div className="movie-info">
        <p className="movie-meta">
          {movie.year} · {movie.category} · {movie.rating}
        </p>
        <h3>{movie.title}</h3>
      </div>
    </div>
  )
}
