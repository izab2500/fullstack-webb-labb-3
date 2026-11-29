<template>
    <nav class="navbar">
        <RouterLink to="/" class="navbar__logo">
            Book API
        </RouterLink>

        <div class="navbar__links">
            <RouterLink to="/" class="navbar__link" exact-active-class="navbar__link--active">
                Home
            </RouterLink>

            <RouterLink to="/books" class="navbar__link" exact-active-class="navbar__link--active">
                Books
            </RouterLink>

            <RouterLink to="/about" class="navbar__link" exact-active-class="navbar__link--active">
                About
            </RouterLink>
        </div>
    </nav>
</template>

<style scoped>
.navbar {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 1.25rem 2.5rem;
    background-color: #294b3a;
    color: white;
}

.navbar__logo {
    color: white;
    font-size: 1.5rem;
    font-weight: bold;
    text-decoration: none;
}

.navbar__links {
    display: flex;
    align-items: center;
    gap: 0.75rem;
}

.navbar__link {
    padding: 0.65rem 1rem;
    border-radius: 0.5rem;
    color: white;
    font-size: 1rem;
    text-decoration: none;
    transition: background-color 0.2s ease;
}

.navbar__link:hover {
    background-color: #3c634d;
}

.navbar__link--active {
    background-color: #ffffff;
    color: #294b3a;
    font-weight: 700;
}

.navbar__link--active:hover {
    background-color: #e8eee9;
}

@media (max-width: 480px) {
    .navbar {
        padding: 1rem;
    }

    .navbar__links {
        gap: 0.25rem;
    }

    .navbar__link {
        padding: 0.6rem;
    }
}
</style>
