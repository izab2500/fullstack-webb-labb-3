<template>
    <div class="home">
        <section class="home__hero">
            <img class="home__hero-image"
                src="https://images.unsplash.com/photo-1530608031805-8e170c1b793a?auto=format&fit=crop&w=2000&q=80"
                alt="The historic Long Room library at Trinity College, Dublin" />

            <div class="home__hero-content">
                <h1>Discover the World of Literature</h1>
                <p>
                    Exploring stories, ideas and perspectives through books.
                </p>
            </div>
        </section>

        <section class="home__introduction">
            <h2>A Passion for Literature</h2>

            <p>
                Literature offers different perspectives on cultures, history, and ways of thinking. I enjoy reading
                fiction by
                authors from around the world, especially classical literature that explores human nature, society, and
                life. I
                find it particularly interesting to analyse characters, understand their personalities and traits, and
                use
                logical reasoning to predict how they might react in different situations.
            </p>
        </section>

        <section class="home__authors">
            <h2>Authors Around the World</h2>

            <div class="home__author-list">
                <article class="home__author">
                    <h3>Hjalmar Söderberg</h3>
                    <p>Swedish author</p>
                    <span>Notable work: Doctor Glas</span>
                </article>

                <article class="home__author">
                    <h3>Fyodor Dostoevsky</h3>
                    <p>Russian author</p>
                    <span>Notable work: Crime and Punishment</span>
                </article>

                <article class="home__author">
                    <h3>Victor Hugo</h3>
                    <p>French author</p>
                    <span>Notable work: Les Misérables</span>
                </article>
            </div>
        </section>

        <section class="home__extra">
            <h2>Literature and Mathematics</h2>

            <p>
                An interesting example is Lewis Carroll, the mathematician
                and author of Alice's Adventures in Wonderland. His work
                combines imagination, logic and wordplay.
            </p>
        </section>
    </div>
</template>

<style scoped>
.home {
    display: flex;
    flex-direction: column;
    gap: 3rem;
}

.home__hero {
    position: relative;
    min-height: 22rem;
    overflow: hidden;
    border-radius: 0.75rem;
    background-color: #294b3a;
}

.home__hero-image {
    position: absolute;
    width: 100%;
    height: 100%;
    object-fit: cover;
    inset: 0;
    opacity: 0.55;
}

.home__hero-content {
    position: relative;
    z-index: 1;
    display: flex;
    flex-direction: column;
    justify-content: center;
    min-height: 22rem;
    padding: 2rem;
    color: white;
}

.home__hero-content h1 {
    max-width: 35rem;
    font-size: 2.5rem;
}

.home__hero-content p {
    font-size: 1.125rem;
}

.home__introduction,
.home__extra {
    max-width: 50rem;
}

.home__introduction p,
.home__extra p {
    line-height: 1.7;
}

.home__author-list {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 1.25rem;
}

.home__author {
    padding: 1.5rem;
    border-radius: 0.5rem;
    background-color: #f0f3f0;
}

.home__author h3 {
    color: #294b3a;
}

.home__author p {
    margin-bottom: 0.75rem;
}

.home__author span {
    font-size: 0.875rem;
}

@media (max-width: 700px) {
    .home__author-list {
        grid-template-columns: 1fr;
    }

    .home__hero-content h1 {
        font-size: 2rem;
    }
}
</style>
