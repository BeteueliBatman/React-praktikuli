import { createContext, useContext, useEffect, useState } from 'react'
import axios from 'axios'

const API_URL =
  'https://raw.githubusercontent.com/lomsadze123/movie-api/refs/heads/main/data.json'

const AppContext = createContext()

export function AppProvider({ children }) {
  const [movies, setMovies] = useState([])
  const [allMovies, setAllMovies] = useState([])
  const [bookmarks, setBookmarks] = useState(
    JSON.parse(localStorage.getItem('bookmarks')) || [],
  )

  useEffect(() => {
    fetch(API_URL)
      .then((res) => res.json())
      .then((data) => {
        const tvSeries = data.filter((item) => item.category === 'TV Series')
        setAllMovies(tvSeries)
        setMovies(tvSeries)
      })
  }, [])

  const searchMovies = async (query) => {
    if (query === '') {
      setMovies(allMovies)
      return
    }

    const res = await axios.get(API_URL)
    const filtered = res.data.filter(
      (item) =>
        item.category === 'TV Series' &&
        item.title.toLowerCase().includes(query.toLowerCase()),
    )
    setMovies(filtered)
  }

  const toggleBookmark = (title) => {
    let newBookmarks = [...bookmarks]

    if (newBookmarks.includes(title)) {
      newBookmarks = newBookmarks.filter((t) => t !== title)
    } else {
      newBookmarks.push(title)
    }

    setBookmarks(newBookmarks)
    localStorage.setItem('bookmarks', JSON.stringify(newBookmarks))
  }

  return (
    <AppContext.Provider value={{ movies, bookmarks, searchMovies, toggleBookmark }}>
      {children}
    </AppContext.Provider>
  )
}

export function useApp() {
  return useContext(AppContext)
}
