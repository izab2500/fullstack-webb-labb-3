<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { getBooks, deleteBook } from '../services/bookService.js'
import BookCard from '../components/BookCard.vue'

const router = useRouter()

const books = ref([])
const isLoading = ref(true)
const errorMessage = ref('')

async function loadBooks() {
    try {
        errorMessage.value = ''
        books.value = await getBooks()
    } catch (error) {
        errorMessage.value = error.message
    } finally {
        isLoading.value = false
    }
}

function addBook() {
    router.push('/books/new')
}

function viewBook(bookId) {
    router.push(`/books/${bookId}`)
}

function editBook(bookId) {
    router.push(`/books/${bookId}/edit`)
}

async function removeBook(bookId) {
    const confirmed = window.confirm('Are you sure you want to delete this book?')

    if (!confirmed) {
        return
    }

    try {
        await deleteBook(bookId)

        books.value = books.value.filter((book) => book.id !== bookId)
    } catch (error) {
        errorMessage.value = error.message
    }
}

onMounted(() => {
    loadBooks()
})
</script>

<template>
    <div class="books">
        <header class="books__header">
            <div>
                <h1>My Books</h1>
                <p>Explore and manage your book collection.</p>
            </div>

            <button class="books__add-button" @click="addBook">
                Add Book
            </button>
        </header>

        <p v-if="isLoading">Loading books...</p>

        <p v-else-if="errorMessage" class="books__error">
            {{ errorMessage }}
        </p>

        <p v-else-if="books.length === 0">
            No books found. Your collection is empty.
        </p>

        <div v-else class="books__list">
            <BookCard v-for="book in books" :key="book.id" :book="book" @view="viewBook" @edit="editBook"
                @delete="removeBook" />
        </div>
    </div>
</template>

<style scoped>
.books {
    max-width: 65rem;
    margin: 0 auto;
}

.books__header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 1rem;
    margin-bottom: 2rem;
}

.books__header h1 {
    margin-bottom: 0.5rem;
    color: #294b3a;
    font-size: 2rem;
}

.books__header p {
    color: #555555;
}

.books__add-button {
    padding: 0.75rem 1.25rem;
    border: none;
    border-radius: 0.375rem;
    background-color: #294b3a;
    color: white;
    cursor: pointer;
}

.books__list {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(15rem, 1fr));
    gap: 1.5rem;
}

.books__error {
    color: #b42318;
}

@media (max-width: 480px) {
    .books__header {
        align-items: flex-start;
        flex-direction: column;
    }

    .books__list {
        grid-template-columns: 1fr;
    }
}
</style>
