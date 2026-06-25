import { useApp } from '../context/AppContext'
import MovieCard from './MovieCard'
import './MovieGrid.css'

export default function MovieGrid() {
  const { movies } = useApp()

  return (
    <section>
      <h1 className="page-title">TV Series</h1>
      <div className="movie-grid">
        {movies.map((movie) => (
          <MovieCard key={movie.title} movie={movie} />
        ))}
      </div>
    </section>
  )
}
