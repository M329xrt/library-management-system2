
import { useEffect, useState } from 'react'
import api from '../services/api'
import BookCard from './BookCard'

function BookGrid({ genreId, search }) {
  const [books, setBooks] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    let cancelled = false

    async function fetchBooks() {
      try {
        setLoading(true)
        setError('')

        const params = {}

        if (genreId) {
          params.genreId = genreId
        }

        if (search.trim()) {
          params.search = search.trim()
        }

        const response = await api.get('/books', { params })

        if (!cancelled) {
          setBooks(response.data.data || [])
        }
      } catch (err) {
        if (!cancelled) {
          setError(
            err.response?.data?.message || 'Failed to load books.'
          )
        }
      } finally {
        if (!cancelled) {
          setLoading(false)
        }
      }
    }

    fetchBooks()

    return () => {
      cancelled = true
    }
  }, [genreId, search])

  if (loading) {
    return <p className="p-6 text-center">Loading books...</p>
  }

  if (error) {
    return <p className="p-6 text-center text-red-600">{error}</p>
  }

  if (books.length === 0) {
    return <p className="p-6 text-center">No books found.</p>
  }

  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {books.map((book) => (
        <BookCard key={book.id} book={book} />
      ))}
    </div>
  )
}

export default BookGrid;
