<template>
    <h1 class="section-title">All saved posts</h1>
    <div class="card saved-list">
        <div class="save-card">
            <div class="save-header d-flex justify-content-between align-items-center">
                <div class="save-stats d-flex align-items-center">
                    <span>0 votes</span>
                    <span class="answer-count">0 answers</span>
                    <span class="view-count">2 views</span>
                </div>
                <div class="save-actions d-flex align-items-center">
                    <span class="saved-in">
                        <svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16">
                            <path d="M4 1.5h8a1 1 0 0 1 1 1v12l-5-3-5 3v-12a1 1 0 0 1 1-1m0 1v10.2l4-2.4 4 2.4V2.5z">
                            </path>
                        </svg>
                        Saved post
                    </span>
                    <details class="save-menu">
                        <summary aria-label="More save options">
                            <svg aria-hidden="true" width="17" height="18" viewBox="0 0 17 18">
                                <path
                                    d="M7 4.5a1.5 1.5 0 1 1 3 0 1.5 1.5 0 0 1-3 0m0 5a1.5 1.5 0 1 1 3 0 1.5 1.5 0 0 1-3 0M8.5 13a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3">
                                </path>
                            </svg>
                        </summary>
                        <div class="save-menu-options">
                            <button type="button">Unsave</button>
                        </div>
                    </details>
                </div>
            </div>
            <a href="#" class="post_title d-block">
                DotCMS or Tinymce: Remove the "Edit Image" option in a Binary field
            </a>
            <div class="post-bottom d-flex justify-content-between align-items-center">
                <div class="post-tags d-flex align-items-center">
                    <button class="btn post_tag">tinymce</button>
                    <button class="btn post_tag">tinymce-4</button>
                    <button class="btn post_tag">tinymce-5</button>
                    <button class="btn post_tag">dotcms</button>
                </div>
                <div class="user-info d-flex align-items-center">
                    <a href="#" class="user_card">
                        <img src="https://web.archive.org/web/20230901021322im_/https://www.gravatar.com/avatar/ecde56d63d638efa00dbd7808c54d055?s=32&d=identicon&r=PG&f=y&so-version=2"
                            class="avatar">
                        hotchoco
                    </a>
                    <p class="stat_text mb-0">
                        <span class="user-reputation">77</span>
                        asked
                        <span>1 min ago</span>
                    </p>
                </div>
            </div>
        </div>
    </div>
</template>

<style scoped>
.section-title {
    margin-bottom: 16px;
    font-size: 1.41538462rem;
}

.avatar {
    width: 16px;
    height: 16px;
    border-radius: 4px;
}

.save-header {
    gap: 12px;
    flex-wrap: wrap;
    margin-bottom: 4px;
}

.save-stats,
.save-actions {
    gap: 8px;
    white-space: nowrap;
}

.save-stats,
.saved-in {
    font-size: 12px;
}

.save-stats {
    color: hsl(210, 8%, 35%);
}

.answer-count {
    padding: 2px 4px;
    border: 1px solid hsl(145, 55%, 40%);
    border-radius: 3px;
    color: hsl(145, 55%, 32%);
}

.view-count {
    color: hsl(22, 85%, 48%);
}

.saved-in {
    display: flex;
    align-items: center;
    gap: 4px;
    color: hsl(210, 8%, 45%);
}

.saved-in svg {
    fill: currentColor;
}

.user_card {
    font-size: 12px;
    text-decoration: none;
    margin-right: 4px;
}

.user_card:hover {
    color: hsl(206, 100%, 52%);
}

.post_tag {
    color: hsl(205, 47%, 42%);
    background-color: hsl(205, 46%, 92%);
    font-size: 12px;
    height: 23px;
    padding: .4em .5em;
    margin-right: 4px;
    border-radius: 4px;
    line-height: 1;
}

.post_tag:hover {
    color: hsl(205, 46%, 32%);
    background-color: hsl(205, 53%, 88%);
}

.btn.post_tag:active {
    color: hsl(205, 46%, 32%);
    background-color: hsl(205, 53%, 88%);
    border-color: transparent;
}

.post_title {
    overflow-wrap: break-word !important;
    text-decoration: none;
    font-size: 16px;
}

.post_title:hover {
    color: hsl(206, 100%, 52%);
}

.stat_text {
    font-size: 13px;
    color: hsl(210, 8%, 45%);
    line-height: 1.4;
}

.user-reputation {
    color: hsl(210, 8%, 35%);
    font-weight: 600;
}

.saved-list {
    overflow: hidden;
    border: 1px solid hsl(210, 8%, 85%);
    border-radius: 6px;
}

.save-card {
    padding: 16px;
}

.save-card+.save-card {
    border-top: 1px solid hsl(210, 8%, 85%);
}

.post-bottom {
    gap: 12px;
    margin-top: 8px;
}

.save-menu {
    position: relative;
    z-index: 1;
}

.save-menu summary {
    display: flex;
    padding: 2px;
    border-radius: 4px;
    color: hsl(210, 8%, 45%);
    cursor: pointer;
    list-style: none;
}

.save-menu summary::-webkit-details-marker {
    display: none;
}

.save-menu summary:hover {
    background-color: hsl(210, 8%, 95%);
}

.save-menu summary svg {
    fill: currentColor;
}

.save-menu-options {
    position: absolute;
    top: 100%;
    right: 0;
    min-width: 120px;
    padding: 4px 0;
    border: 1px solid hsl(210, 8%, 85%);
    border-radius: 4px;
    background-color: white;
    box-shadow: 0 2px 6px hsla(210, 8%, 15%, 0.15);
}

.save-menu-options button {
    width: 100%;
    padding: 6px 12px;
    border: 0;
    background: transparent;
    color: hsl(210, 8%, 25%);
    font-size: 13px;
    text-align: left;
}

.save-menu-options button:hover {
    background-color: hsl(210, 8%, 95%);
}
</style>