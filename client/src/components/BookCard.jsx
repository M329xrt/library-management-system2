
import { Link } from 'react-router-dom'
import { useReadingList } from '../context/ReadingListContext'

function BookCard({ book }) {
  const { books, addBook, removeBook } = useReadingList()

  const isSaved = books.some((item) => item.id === book.id)

  return (
    <article className="rounded-lg border border-gray-200 bg-white p-5 shadow-sm">
      <h2 className="mb-2 text-lg font-bold text-gray-900">
        {book.title}
      </h2>

      <p className="text-gray-600">Author: {book.author}</p>

      <p className="mt-2 text-sm text-gray-500">
        Genre: {book.genre?.name || 'Uncategorized'}
      </p>

      <div className="mt-4 flex flex-wrap gap-2">
        <Link
          to={`/books/${book.id}`}
          className="rounded bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
        >
          View Details
        </Link>

        <button
          onClick={() =>
            isSaved ? removeBook(book.id) : addBook(book)
          }
          className="rounded border border-blue-600 px-4 py-2 text-blue-600 hover:bg-blue-50"
        >
          {isSaved ? 'Remove Saved' : 'Add to Reading List'}
        </button>
      </div>
    </article>
  )
}

export default BookCard;
