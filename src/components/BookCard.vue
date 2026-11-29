<script setup>
defineProps({
    book: {
        type: Object,
        required: true,
    },
})

const emit = defineEmits(['view', 'edit', 'delete'])
</script>

<template>
    <article class="book-card">
        <h2>{{ book.title }}</h2>
        <p>Author: {{ book.author }}</p>
        <p>Publication year: {{ book.publication_year }}</p>
        <p>Status: {{ book.is_read ? 'Read' : 'Not read' }}</p>

        <div class="book-card__actions">
            <button @click="emit('view', book.id)">View</button>
            <button @click="emit('edit', book.id)">Edit</button>
            <button @click="emit('delete', book.id)">Delete</button>
        </div>
    </article>
</template>

<style scoped>
.book-card {
    padding: 1.5rem;
    border: 0.0625rem solid #dddddd;
    border-radius: 0.5rem;
    background-color: #ffffff;
}

.book-card h2 {
    margin-bottom: 1rem;
    color: #294b3a;
    font-size: 1.25rem;
}

.book-card p {
    margin-bottom: 0.5rem;
    color: #444444;
}

.book-card__actions {
    display: flex;
    flex-wrap: wrap;
    gap: 0.5rem;
    margin-top: 1.25rem;
}

.book-card__actions button {
    padding: 0.5rem 0.75rem;
    border: none;
    border-radius: 0.25rem;
    background-color: #294b3a;
    color: white;
    cursor: pointer;
}

.book-card__actions button:last-child {
    background-color: #b42318;
}
</style>
