<script setup>
import { ref } from "vue";

const activeTab = ref("Answers");
</script>

<template>
    <div class="activity-layout d-flex align-items-start">
        <nav class="activity-nav d-none d-lg-block" aria-label="Activity">
            <ul class="nav flex-column">
                <li class="nav-item">
                    <button type="button" class="nav-link activity-nav-link"
                        :class="{ active: activeTab === 'Answers' }" title="Answers you provided"
                        @click="activeTab = 'Answers'">
                        <span>Answers</span>
                    </button>
                </li>
                <li class="nav-item">
                    <button type="button" class="nav-link activity-nav-link"
                        :class="{ active: activeTab === 'Questions' }" title="Questions you asked"
                        @click="activeTab = 'Questions'">
                        <span>Questions</span>
                    </button>
                </li>
                <li class="nav-item">
                    <button type="button" class="nav-link activity-nav-link" :class="{ active: activeTab === 'Tags' }"
                        title="Tags you have posts in" @click="activeTab = 'Tags'">
                        <span>Tags</span>
                    </button>
                </li>
                <li class="nav-item">
                    <button type="button" class="nav-link activity-nav-link"
                        :class="{ active: activeTab === 'Articles' }" title="Articles you created"
                        @click="activeTab = 'Articles'">
                        <span>Articles</span>
                    </button>
                </li>
                <li class="nav-item">
                    <button type="button" class="nav-link activity-nav-link"
                        :class="{ active: activeTab === 'Following' }" title="Posts you are following"
                        @click="activeTab = 'Following'">
                        <span>Following</span>
                    </button>
                </li>
                <li class="nav-item">
                    <button type="button" class="nav-link activity-nav-link"
                        :class="{ active: activeTab === 'Responses' }" title="Your recent responses"
                        @click="activeTab = 'Responses'">
                        <span>Responses</span>
                    </button>
                </li>
                <li class="nav-item">
                    <button type="button" class="nav-link activity-nav-link" :class="{ active: activeTab === 'Votes' }"
                        title="Votes you have cast" @click="activeTab = 'Votes'">
                        <span>Votes</span>
                    </button>
                </li>
            </ul>
        </nav>

        <section v-if="activeTab === 'Answers'" id="answers-tab" class="answers-content flex-grow-1">
            <div class="activity-header d-flex align-items-end justify-content-between flex-wrap gap-2 mb-2">
                <h2 class="activity-title">0 Answers</h2>
            </div>
            <div class="card activity-card">
                <div class="activity-empty-state d-flex align-items-center justify-content-center">
                    <p class="mb-0">
                        You have not <a href="#">answered</a> any questions
                    </p>
                </div>
                <div class="activity-footer">
                    <a href="#">Deleted answers</a>
                </div>
            </div>
        </section>

        <section v-else-if="activeTab === 'Questions'" id="questions-tab" class="questions-content flex-grow-1">
            <div class="activity-header d-flex align-items-end justify-content-between flex-wrap gap-2 mb-2">
                <h2 class="activity-title">0 Questions</h2>
            </div>
            <div class="card activity-card">
                <div class="activity-empty-state d-flex align-items-center justify-content-center">
                    <p class="mb-0">
                        You have not <a href="#">asked</a> any questions
                    </p>
                </div>
                <div class="activity-footer">
                    <a href="#">Deleted questions</a>
                </div>
            </div>
        </section>

        <section v-else-if="activeTab === 'Articles'" id="articles-tab" class="articles-content flex-grow-1">
            <div class="activity-header d-flex align-items-end justify-content-between flex-wrap gap-2 mb-2">
                <h2 class="activity-title">0 Articles</h2>
            </div>
            <div class="card activity-card">
                <div class="activity-empty-state d-flex align-items-center justify-content-center">
                    <p class="mb-0">
                        You have not created any <a href="#">articles</a>
                    </p>
                </div>
            </div>
        </section>

        <section v-else-if="activeTab === 'Following'" id="following-tab" class="following-content flex-grow-1">
            <div class="activity-header d-flex align-items-end justify-content-between flex-wrap gap-2 mb-2">
                <h2 class="activity-title">0 Followed posts</h2>
            </div>
            <div class="card activity-card">
                <div class="activity-empty-state d-flex align-items-center justify-content-center">
                    <p class="mb-0">
                        You are not <a href="#">following any posts</a>
                    </p>
                </div>
            </div>
        </section>
        
    </div>
</template>

<style scoped>
.activity-layout {
    width: 100%;
}

.activity-nav {
    flex: 0 0 160px;
}

.activity-title {
    margin: 0;
    font-size: 20px;
    font-weight: 400;
}

.answers-sort-button:focus {
    box-shadow: none;
}

.activity-card {
    overflow: hidden;
    border-color: hsl(210, 8%, 85%);
    border-radius: 6px;
}

.activity-empty-state {
    min-height: 113px;
    padding: 24px;
    color: hsl(210, 8%, 45%);
    font-size: 13px;
}

.activity-empty-state a,
.activity-footer a {
    color: hsl(206, 100%, 40%);
    text-decoration: none;
}

.activity-empty-state a:hover,
.activity-footer a:hover {
    color: hsl(206, 100%, 32%);
    text-decoration: underline;
}

.activity-footer {
    min-height: 50px;
    padding: 15px 16px;
    border-top: 1px solid hsl(210, 8%, 85%);
    font-size: 13px;
}

.activity-nav .nav-item {
    width: 127px;
}

.activity-nav-link {
    width: 100%;
    padding: 5px 11px;
    border: 0;
    border-radius: 20px;
    background: transparent;
    color: hsl(210, 8%, 35%);
    font-size: 13px;
    font-family: inherit;
    line-height: 19px;
    text-align: left;
    white-space: nowrap;
    cursor: pointer;
}

.activity-nav-link:hover {
    color: hsl(210, 8%, 15%);
    background-color: hsl(210, 8%, 95%);
}

.activity-nav-link.active {
    color: hsl(210, 8%, 15%);
    background-color: hsl(210, 8%, 95%);
    font-weight: 600;
}
</style>