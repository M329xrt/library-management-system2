
import { Link } from 'react-router-dom'
import { useReadingList } from '../context/ReadingListContext'
import { useAuth } from '../context/AuthContext'

function ReadingListPage() {
  const { books, removeBook, clearList } = useReadingList()
  const { user, logout } = useAuth()

  return (
    <main className="mx-auto max-w-5xl p-6">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-3xl font-bold">My Reading List</h1>
          <p className="text-gray-600">Welcome, {user?.name}</p>
        </div>

        <button
          onClick={logout}
          className="rounded border px-4 py-2"
        >
          Logout
        </button>
      </div>

      <Link to="/" className="text-blue-600 underline">
        Back to catalogue
      </Link>

      <div className="mt-6 flex items-center justify-between">
        <p>{books.length} saved book(s)</p>

        {books.length > 0 && (
          <button
            onClick={clearList}
            className="rounded bg-red-600 px-4 py-2 text-white"
          >
            Clear List
          </button>
        )}
      </div>

      {books.length === 0 ? (
        <p className="mt-8 text-gray-600">
          Your reading list is empty. Add books from the catalogue.
        </p>
      ) : (
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {books.map((book) => (
            <article key={book.id} className="rounded-lg border bg-white p-5">
              <h2 className="font-bold">{book.title}</h2>
              <p className="mt-2 text-gray-600">{book.author}</p>

              <div className="mt-4 flex gap-3">
                <Link
                  to={`/books/${book.id}`}
                  className="text-blue-600 underline"
                >
                  View
                </Link>

                <button
                  onClick={() => removeBook(book.id)}
                  className="text-red-600 underline"
                >
                  Remove
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
    </main>
  )
}

export default ReadingListPage;
