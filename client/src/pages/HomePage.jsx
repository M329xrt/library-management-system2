
import { useEffect, useState } from 'react'
import api from '../services/api'
import SearchBar from '../components/SearchBar'
import BookGrid from '../components/BookGrid'

function HomePage() {
  const [search, setSearch] = useState('')
  const [genreId, setGenreId] = useState('')
  const [genres, setGenres] = useState([])
  const [genreError, setGenreError] = useState('')

  useEffect(() => {
    let cancelled = false

    async function fetchGenres() {
      try {
        const response = await api.get('/genres')

        const genreList = Array.isArray(response.data)
          ? response.data
          : response.data.data || []

        if (!cancelled) {
          setGenres(genreList)
        }
      } catch (err) {
        if (!cancelled) {
          setGenreError('Could not load genres.')
        }
      }
    }

    fetchGenres()

    return () => {
      cancelled = true
    }
  }, [])

  return (
    <main className="mx-auto min-h-screen w-full max-w-7xl px-6 py-10">
          <nav className="mb-8 flex flex-wrap gap-4 border-b pb-4">
      <a href="/" className="text-blue-600">Catalogue</a>
      <a href="/login" className="text-blue-600">Login</a>
      <a href="/register" className="text-blue-600">Register</a>
      <a href="/reading-list" className="text-blue-600">Reading List</a>
      <a href="/booking" className="text-blue-600">Book a Space</a>
    </nav>
      <header className="mb-8">
        <h1 className="mb-2 text-3xl font-bold text-gray-900">
          Library Catalogue
        </h1>

        <p className="text-gray-600">
          Explore books available in our library.
        </p>
      </header>

      <section className="mb-8 grid grid-cols-1 gap-4 md:grid-cols-2">
        <SearchBar onSearch={setSearch} />

        <select
          value={genreId}
          onChange={(e) => setGenreId(e.target.value)}
          className="rounded-lg border border-gray-300 bg-white p-3"
        >
          <option value="">All Genres</option>

          {genres.map((genre) => (
            <option key={genre.id} value={genre.id}>
              {genre.name}
            </option>
          ))}
        </select>
      </section>

      {genreError && (
        <p className="mb-4 text-red-600">{genreError}</p>
      )}

      <BookGrid genreId={genreId} search={search} />
    </main>
  )
}

export default HomePage;
