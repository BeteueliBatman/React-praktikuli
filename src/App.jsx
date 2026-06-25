import Navbar from './components/Navbar'
import SearchBar from './components/SearchBar'
import MovieGrid from './components/MovieGrid'
import { AppProvider } from './context/AppContext'
import './App.css'

function App() {
  return (
    <AppProvider>
      <div className="app">
        <Navbar />
        <main className="main">
          <SearchBar />
          <MovieGrid />
        </main>
      </div>
    </AppProvider>
  )
}

export default App
