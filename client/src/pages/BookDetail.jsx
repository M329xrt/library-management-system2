
import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import api from '../services/api'

function BookDetail() {
  const { id } = useParams()

  const [book, setBook] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    let cancelled = false

    async function fetchBook() {
      try {
        setLoading(true)
        setError('')

        const response = await api.get(`/books/${id}`)

        if (!cancelled) {
          setBook(response.data.data ?? response.data)
        }
      } catch (err) {
        if (!cancelled) {
          setError(
            err.response?.data?.message || 'Could not load this book.'
          )
        }
      } finally {
        if (!cancelled) {
          setLoading(false)
        }
      }
    }

    fetchBook()

    return () => {
      cancelled = true
    }
  }, [id])

  if (loading) {
    return <p className="p-6 text-center">Loading book details...</p>
  }

  if (error) {
    return (
      <main className="mx-auto max-w-3xl p-6">
        <p className="mb-4 text-red-600">{error}</p>
        <Link to="/" className="text-blue-600 underline">
          Back to catalogue
        </Link>
      </main>
    )
  }

  if (!book) {
    return <p className="p-6 text-center">Book not found.</p>
  }

  return (
    <main className="mx-auto max-w-3xl p-6">
      <Link to="/" className="mb-6 inline-block text-blue-600 underline">
        ← Back to catalogue
      </Link>

      <article className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm">
        <h1 className="mb-4 text-3xl font-bold text-gray-900">
          {book.title}
        </h1>

        <p className="mb-2 text-gray-700">
          <strong>Author:</strong> {book.author}
        </p>

        <p className="mb-2 text-gray-700">
          <strong>Genre:</strong> {book.genre?.name || 'Uncategorized'}
        </p>

        <p className="mb-2 text-gray-700">
          <strong>ISBN:</strong> {book.isbn}
        </p>

        <p className="mb-2 text-gray-700">
          <strong>Availability:</strong>{' '}
          {book.available ? 'Available' : 'Not available'}
        </p>

        {book.totalCopies !== undefined && (
          <p className="text-gray-700">
            <strong>Total copies:</strong> {book.totalCopies}
          </p>
        )}
      </article>
    </main>
  )
}

export default BookDetail;
