<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { getBook, createBook, updateBook } from '../services/bookService.js'

const route = useRoute()
const router = useRouter()

const isEditMode = computed(() => Boolean(route.params.id))

const form = ref({
    title: '',
    author: '',
    publication_year: '',
    is_read: false,
})

const isLoading = ref(false)
const isSaving = ref(false)
const errorMessage = ref('')
const validationErrors = ref({})

async function loadBook() {
    if (!isEditMode.value) {
        return
    }

    isLoading.value = true

    try {
        const book = await getBook(route.params.id)

        form.value = {
            title: book.title,
            author: book.author,
            publication_year: book.publication_year,
            is_read: book.is_read,
        }
    } catch (error) {
        errorMessage.value = error.message
    } finally {
        isLoading.value = false
    }
}

function validateForm() {
    validationErrors.value = {}

    if (!form.value.title.trim()) {
        validationErrors.value.title = 'Title is required.'
    } else if (form.value.title.trim().length > 255) {
        validationErrors.value.title = 'Title cannot exceed 255 characters.'
    }

    if (!form.value.author.trim()) {
        validationErrors.value.author = 'Author is required.'
    } else if (form.value.author.trim().length > 255) {
        validationErrors.value.author = 'Author cannot exceed 255 characters.'
    }

    const year = Number(form.value.publication_year)

    if (!form.value.publication_year) {
        validationErrors.value.publication_year = 'Publication year is required.'
    } else if (!Number.isInteger(year) || year <= 0) {
        validationErrors.value.publication_year = 'Enter a valid positive whole number.'
    }

    return Object.keys(validationErrors.value).length === 0
}

async function submitForm() {
    errorMessage.value = ''

    if (!validateForm()) {
        return
    }

    isSaving.value = true

    const bookData = {
        title: form.value.title.trim(),
        author: form.value.author.trim(),
        publication_year: Number(form.value.publication_year),
        is_read: form.value.is_read,
    }

    try {
        if (isEditMode.value) {
            await updateBook(route.params.id, bookData)
        } else {
            await createBook(bookData)
        }

        router.push('/books')
    } catch (error) {
        errorMessage.value = error.message
    } finally {
        isSaving.value = false
    }
}

function cancelForm() {
    router.push('/books')
}

onMounted(() => {
    loadBook()
})
</script>

<template>
    <div class="book-form">
        <h1>{{ isEditMode ? 'Edit Book' : 'Add Book' }}</h1>

        <p v-if="isLoading">Loading book...</p>

        <form v-else @submit.prevent="submitForm">
            <div class="book-form__group">
                <label for="title">Title</label>
                <input id="title" v-model="form.title" type="text" maxlength="255" required />
                <p v-if="validationErrors.title" class="book-form__error">
                    {{ validationErrors.title }}
                </p>
            </div>

            <div class="book-form__group">
                <label for="author">Author</label>
                <input id="author" v-model="form.author" type="text" maxlength="255" required />
                <p v-if="validationErrors.author" class="book-form__error">
                    {{ validationErrors.author }}
                </p>
            </div>

            <div class="book-form__group">
                <label for="publication_year">Publication Year</label>
                <input id="publication_year" v-model="form.publication_year" type="number" min="1" step="1" required />
                <p v-if="validationErrors.publication_year" class="book-form__error">
                    {{ validationErrors.publication_year }}
                </p>
            </div>

            <div class="book-form__checkbox">
                <input id="is_read" v-model="form.is_read" type="checkbox" />
                <label for="is_read">I have read this book</label>
            </div>

            <p v-if="errorMessage" class="book-form__error">
                {{ errorMessage }}
            </p>

            <div class="book-form__actions">
                <button type="submit" :disabled="isSaving">
                    {{ isSaving ? 'Saving...' : isEditMode ? 'Update Book' : 'Create Book' }}
                </button>

                <button type="button" @click="cancelForm">
                    Cancel
                </button>
            </div>
        </form>
    </div>
</template>

<style scoped>
.book-form {
    max-width: 40rem;
    margin: 0 auto;
}

.book-form h1 {
    margin-bottom: 2rem;
    color: #294b3a;
    font-size: 2rem;
}

.book-form__group {
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
    margin-bottom: 1.5rem;
}

.book-form__group label {
    font-weight: 600;
}

.book-form__group input {
    padding: 0.75rem;
    border: 0.0625rem solid #cccccc;
    border-radius: 0.375rem;
    font-size: 1rem;
}

.book-form__checkbox {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    margin-bottom: 1.5rem;
}

.book-form__actions {
    display: flex;
    flex-wrap: wrap;
    gap: 0.75rem;
}

.book-form__actions button {
    padding: 0.75rem 1.25rem;
    border: none;
    border-radius: 0.375rem;
    background-color: #294b3a;
    color: white;
    cursor: pointer;
}

.book-form__actions button:disabled {
    opacity: 0.6;
    cursor: not-allowed;
}

.book-form__error {
    margin-bottom: 1rem;
    color: #b42318;
}
</style>
