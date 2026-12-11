<template>
    <nav class="activity-nav d-none d-lg-block" aria-label="Activity">
        <ul class="nav flex-column">
            <li class="nav-item">
                <button type="button" class="nav-link activity-nav-link active" title="Answers you provided">
                    <span>Answers</span>
                </button>
            </li>
            <li class="nav-item">
                <button type="button" class="nav-link activity-nav-link" title="Questions you asked">
                    <span>Questions</span>
                </button>
            </li>
            <li class="nav-item">
                <button type="button" class="nav-link activity-nav-link" title="Tags you have posts in">
                    <span>Tags</span>
                </button>
            </li>
            <li class="nav-item">
                <button type="button" class="nav-link activity-nav-link" title="Posts you are following">
                    <span>Following</span>
                </button>
            </li>
            <li class="nav-item">
                <button type="button" class="nav-link activity-nav-link" title="Your recent responses">
                    <span>Responses</span>
                </button>
            </li>
            <li class="nav-item">
                <button type="button" class="nav-link activity-nav-link" title="Votes you have cast">
                    <span>Votes</span>
                </button>
            </li>
        </ul>
    </nav>
</template>

<style scoped>
.activity-nav {
    flex: 0 0 160px;
    margin-right: 32px;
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