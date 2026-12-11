<template>
    <div class="row gx-4 gy-3">
        <div class="col-12 col-lg-3">
            <div id="stats" class="stats">
                <h1 class="section-title">Stats</h1>
                <div class="card stats-card">
                    <div class="card-body d-flex flex-wrap justify-content-between gap-3">
                        <div class="stats-item">
                            <div class="stats-value">1</div>
                            <span>reputation</span>
                        </div>
                        <div class="stats-item" title="Estimated number of times people viewed your helpful posts
(based on page views of your questions
and questions where you wrote highly-ranked answers)">
                            <div class="stats-value">897</div>
                            <span>reached</span>
                        </div>
                        <div class="stats-item">
                            <div class="stats-value">0</div>
                            <span>answers</span>
                        </div>
                        <div class="stats-item">
                            <div class="stats-value">1</div>
                            <span>question</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        <div class="col-12 col-lg-9">
            <div id="about" class="about-section">
                <h1 class="section-title">About</h1>
                <p class="about">
                    hello
                </p>
            </div>
        </div>

    </div>
</template>

<style scoped>
.section-title {
    margin-bottom: 8px;
    font-size: 1.41538462rem;
}

.stats-card {
    border-color: hsl(210, 8%, 85%);
    border-radius: 6px;
    color: hsl(210, 8%, 45%);
}

.stats-card .card-body {
    padding: 16px;
}

.stats-item {
    flex: 1 1 5rem;
    min-width: 5rem;
    font-size: 13px;
}

.stats-value {
    color: hsl(210, 8%, 15%);
    font-size: 17px;
}
</style>