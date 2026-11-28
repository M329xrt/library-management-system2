
import { Link } from 'react-router-dom'

function BookCard({ book }) {
  return (
    <article className="rounded-lg border border-gray-200 bg-white p-5 shadow-sm">
      <h2 className="mb-2 text-lg font-bold text-gray-900">
        {book.title}
      </h2>

      <p className="text-gray-600">
        Author: {book.author}
      </p>

      <p className="mt-2 text-sm text-gray-500">
        Genre: {book.genre?.name || 'Uncategorized'}
      </p>

      <Link
        to={`/books/${book.id}`}
        className="mt-4 inline-block rounded bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
      >
        View Details
      </Link>
    </article>
  )
}

export default BookCard
