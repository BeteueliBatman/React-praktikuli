import { useState } from 'react'
import { useApp } from '../context/AppContext'
import './SearchBar.css'

export default function SearchBar() {
  const { searchMovies } = useApp()
  const [value, setValue] = useState('')

  const handleChange = (e) => {
    const text = e.target.value
    setValue(text)
    searchMovies(text)
  }

  return (
    <div className="search-bar">
      <svg className="search-icon" width="24" height="24">
        <use href="/app-icons.svg#search" />
      </svg>
      <input
        type="text"
        placeholder="Search for TV series"
        value={value}
        onChange={handleChange}
      />
    </div>
  )
}
