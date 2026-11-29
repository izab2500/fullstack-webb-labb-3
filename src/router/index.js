import { createRouter, createWebHistory } from 'vue-router'

import HomeView from '@/views/HomeView.vue'
import BooksView from '@/views/BooksView.vue'
import AboutView from '@/views/AboutView.vue'
import BookFormView from '@/views/BookFormView.vue'
import BookDetailsView from '@/views/BookDetailsView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView,
    },
    {
      path: '/books',
      name: 'books',
      component: BooksView,
    },
    {
      path: '/books/new',
      name: 'book-create',
      component: BookFormView,
    },
    {
      path: '/books/:id/edit',
      name: 'book-edit',
      component: BookFormView,
    },
    {
      path: '/books/:id',
      name: 'book-details',
      component: BookDetailsView,
    },
    {
      path: '/about',
      name: 'about',
      component: AboutView,
    },
  ],
})

export default router
