<template>
    <div class="about">
        <header class="about__header">
            <h1>About This Project</h1>
            <p>
                My experience learning and working with Vue.js.
            </p>
        </header>

        <section class="about__section">
            <h2>Getting Started</h2>
            <p>
                I created the project using Vue's official project setup,
                npm create vue@latest, with Vite as the development tool.
            </p>
        </section>

        <section class="about__section">
            <h2>What Went Well?</h2>
            <p>
                I enjoyed working with Vue components and organizing the
                application into separate files. Vue Router also made it
                straightforward to navigate between pages.
            </p>
        </section>

        <section class="about__section">
            <h2>What Was Challenging?</h2>
            <p>
                Nothing in particular. Vue Router and the way components communicate with each other follow logical
                structures
                similar to those found in React and Angular.
            </p>
        </section>

        <section class="about__section">
            <h2>Would I Use Vue Again?</h2>
            <p>
                I would probably like to work more with Vue.js, especially in
                combination with Python and FastAPI as a backend. I think
                this is a good combination for building modern fullstack
                applications. Vue provides a structured and reactive
                frontend, while FastAPI makes it straightforward to build
                efficient and scalable APIs.
            </p>
        </section>
    </div>
</template>

<style scoped>
.about {
    max-width: 55rem;
    margin: 0 auto;
}

.about__header {
    margin-bottom: 2.5rem;
    padding-bottom: 1.5rem;
    border-bottom: 0.125rem solid #294b3a;
}

.about__header h1 {
    margin-bottom: 0.75rem;
    color: #294b3a;
    font-size: 2.25rem;
}

.about__header p {
    font-size: 1.125rem;
    color: #555555;
}

.about__section {
    margin-bottom: 2rem;
}

.about__section h2 {
    margin-bottom: 0.75rem;
    color: #294b3a;
    font-size: 1.375rem;
}

.about__section p {
    line-height: 1.7;
    color: #444444;
}

@media (max-width: 600px) {
    .about__header h1 {
        font-size: 1.875rem;
    }

    .about__section h2 {
        font-size: 1.25rem;
    }
}
</style>
