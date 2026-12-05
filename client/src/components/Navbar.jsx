import { Link } from 'react-router-dom'
import { useReadingList } from '../context/ReadingListContext'

function Navbar() {
  const { books } = useReadingList()

  return (
    <nav className="flex flex-wrap items-center justify-between gap-4 bg-blue-700 p-4 text-white">
      <Link to="/" className="text-xl font-bold">
        Library System
      </Link>

      <div className="flex flex-wrap gap-4">
        <Link to="/">Catalogue</Link>

        <Link to="/reading-list">
          Reading List ({books.length})
        </Link>

        <Link to="/booking">
          Book a Space
        </Link>

        <Link to="/login">Login</Link>

        <Link to="/register">Register</Link>
      </div>
    </nav>
  )
}

export default Navbar;