
import { Routes, Route } from 'react-router-dom'
import HomePage from './pages/HomePage'
import BookDetail from './pages/BookDetail'
import LoginPage from './pages/LoginPage'
import RegisterPage from './pages/RegisterPage'
import ReadingListPage from './pages/ReadingListPage'
import SpaceBookingPage from './pages/SpaceBookingPage'
import ProtectedRoute from './components/ProtectedRoute'

function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/books/:id" element={<BookDetail />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />

      <Route element={<ProtectedRoute />}>
        <Route path="/reading-list" element={<ReadingListPage />} />
        <Route path="/booking" element={<SpaceBookingPage />} />
      </Route>
    </Routes>
  )
}

export default App
