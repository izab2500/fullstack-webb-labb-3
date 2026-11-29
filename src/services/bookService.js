
const API_URL = 'http://127.0.0.1:8000/books/'

// Get all books
export async function getBooks() {
  const response = await fetch(API_URL)

  if (!response.ok) {
    throw new Error('Failed to fetch books.')
  }

  return await response.json()
}

// Get one book
export async function getBook(bookId) {
  const response = await fetch(`${API_URL}${bookId}`)

  if (!response.ok) {
    throw new Error('Failed to fetch book.')
  }

  return await response.json()
}

// Create a book
export async function createBook(bookData) {
  const response = await fetch(API_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(bookData),
  })

  if (!response.ok) {
    throw new Error('Failed to create book')
  }

  return await response.json()
}

// Update a book
export async function updateBook(bookId, bookData) {
  const response = await fetch(`${API_URL}${bookId}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(bookData),
  })

  if (!response.ok) {
    throw new Error('Failed to update book.')
  }

  return await response.json()
}

// Delete a book
export async function deleteBook(bookId) {
  const response = await fetch(`${API_URL}${bookId}`, {
    method: 'DELETE',
  })

  if (!response.ok) {
    throw new Error('Failed to delete book.')
  }
}
