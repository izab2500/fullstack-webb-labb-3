<script setup>
import { ref, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { getBook } from '../services/bookService.js'

const route = useRoute()
const router = useRouter()

const book = ref(null)
const isLoading = ref(true)
const errorMessage = ref('')

async function loadBook() {
    try {
        const bookId = route.params.id
        book.value = await getBook(bookId)
    } catch (error) {
        errorMessage.value = error.message
    } finally {
        isLoading.value = false
    }
}

function goBack() {
    router.push('/books')
}

onMounted(() => {
    loadBook()
})
</script>

<template>
    <div class="book-details">
        <p v-if="isLoading">Loading book...</p>

        <p v-else-if="errorMessage" class="book-details__error">
            {{ errorMessage }}
        </p>

        <div v-else-if="book" class="book-details__content">
            <h1>{{ book.title }}</h1>

            <p><strong>Author:</strong> {{ book.author }}</p>
            <p><strong>Publication year:</strong> {{ book.publication_year }}</p>
            <p><strong>Status:</strong> {{ book.is_read ? 'Read' : 'Not read' }}</p>

            <button class="book-details__back-button" @click="goBack">
                Back to Books
            </button>
        </div>
    </div>
</template>

<style scoped>
.book-details {
    max-width: 45rem;
    margin: 0 auto;
}

.book-details__content {
    padding: 2rem;
    border: 0.0625rem solid #dddddd;
    border-radius: 0.5rem;
    background-color: #ffffff;
}

.book-details__content h1 {
    margin-bottom: 1.5rem;
    color: #294b3a;
    font-size: 2rem;
}

.book-details__content p {
    margin-bottom: 1rem;
    color: #444444;
}

.book-details__back-button {
    margin-top: 1rem;
    padding: 0.75rem 1.25rem;
    border: none;
    border-radius: 0.375rem;
    background-color: #294b3a;
    color: white;
    cursor: pointer;
}

.book-details__error {
    color: #b42318;
}
</style>
