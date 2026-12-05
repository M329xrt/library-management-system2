
import { createContext, useContext, useEffect, useReducer } from 'react'

const ReadingListContext = createContext(null)

function readingListReducer(state, action) {
  switch (action.type) {
    case 'ADD_BOOK':
      if (state.some((book) => book.id === action.payload.id)) {
        return state
      }
      return [...state, action.payload]

    case 'REMOVE_BOOK':
      return state.filter((book) => book.id !== action.payload)

    case 'CLEAR_LIST':
      return []

    default:
      return state
  }
}

function getSavedBooks() {
  try {
    return JSON.parse(localStorage.getItem('readingList')) || []
  } catch {
    return []
  }
}

export function ReadingListProvider({ children }) {
  const [books, dispatch] = useReducer(readingListReducer, [], getSavedBooks)

  useEffect(() => {
    localStorage.setItem('readingList', JSON.stringify(books))
  }, [books])

  function addBook(book) {
    dispatch({ type: 'ADD_BOOK', payload: book })
  }

  function removeBook(id) {
    dispatch({ type: 'REMOVE_BOOK', payload: id })
  }

  function clearList() {
    dispatch({ type: 'CLEAR_LIST' })
  }

  return (
    <ReadingListContext.Provider value={{ books, addBook, removeBook, clearList }}>
      {children}
    </ReadingListContext.Provider>
  )
}

export function useReadingList() {
  const context = useContext(ReadingListContext)

  if (!context) {
    throw new Error('useReadingList must be used inside ReadingListProvider')
  }

  return context
}
