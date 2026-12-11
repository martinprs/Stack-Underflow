<script setup>
import { ref } from "vue";

const activeTab = ref("EditProfile");
const deleteTermsAccepted = ref(false);
</script>

<template>
    <div class="settings-layout">
        <aside class="settings-sidebar">
            <h1 class="settings_title">Personal information</h1>
            <nav class="settings-nav" aria-label="Settings">
                <ul class="nav flex-column">
                    <li class="nav-item">
                        <button class="nav-link settings-nav-link" :class="{ active: activeTab === 'EditProfile' }"
                            @click="activeTab = 'EditProfile'">
                            <span>Edit profile</span>
                        </button>
                    </li>
                    <li class="nav-item">
                        <button class="nav-link settings-nav-link" :class="{ active: activeTab === 'DeleteProfile' }"
                            @click="activeTab = 'DeleteProfile'">
                            <span>Delete profile</span>
                        </button>
                    </li>
                </ul>
            </nav>
        </aside>

        <main class="settings-content">
            <section v-if="activeTab === 'EditProfile'" id="edit-tab" class="edit-content">
                <div class="edit-heading">
                    <h2 class="h3 mb-0">Edit your profile</h2>
                </div>

                <form @submit.prevent>
                    <h3 class="edit-section-title">Public information</h3>
                    <div class="card edit-card">
                        <div class="row g-3">
                            <div class="col-12">
                                <label class="form-label">Profile image</label>
                                <div class="d-flex align-items-center gap-3">
                                    <img class="profile-avatar" src="../../assets/temp/26nJXbOM.png">
                                    <button class="btn btn-outline-secondary btn-sm" type="button">Change
                                        picture</button>
                                </div>
                            </div>
                            <div class="col-md-8">
                                <label class="form-label" for="display-name">Display name</label>
                                <input id="display-name" class="form-control" type="text" maxlength="30">
                            </div>
                            <div class="col-md-8">
                                <label class="form-label" for="location">Location</label>
                                <input id="location" class="form-control" type="text" maxlength="100">
                            </div>
                            <div class="col-md-8">
                                <label class="form-label" for="profile-title">Title</label>
                                <input id="profile-title" class="form-control" type="text" maxlength="225"
                                    placeholder="No title has been set">
                            </div>
                            <div class="col-12">
                                <label class="form-label" for="about-me">About me</label>
                                <textarea id="about-me" class="form-control about-textarea" rows="8"></textarea>
                            </div>
                        </div>
                    </div>

                    <h3 class="edit-section-title">Links</h3>
                    <div class="card edit-card">
                        <div class="row g-3">
                            <div class="col-md-6">
                                <label class="form-label" for="website-link">Website link</label>
                                <div class="input-icon-field">
                                    <svg aria-hidden="true" class="input-icon" width="18" height="18"
                                        viewBox="0 0 18 18">
                                        <path
                                            d="M7.22 11.83a6 6 0 0 0 1.62.85l.61-1.8a4.1 4.1 0 1 1 4.04-.8l1.26 1.42a6 6 0 1 0-7.53.33m3.43-5.6a6 6 0 0 0-1.6-.87L8.4 7.15a4.1 4.1 0 1 1-4.05.73L3.12 6.43a6 6 0 1 0 7.53-.2">
                                        </path>
                                    </svg>
                                    <input id="website-link" class="form-control" type="url">
                                </div>
                            </div>
                            <div class="col-md-6">
                                <label class="form-label" for="x-link">X link</label>
                                <div class="input-icon-field">
                                    <svg aria-hidden="true" class="input-icon" width="18" height="18"
                                        viewBox="0 -100 1200 1400" fill="currentColor"
                                        xmlns="http://www.w3.org/2000/svg">
                                        <path
                                            d="M714.163 519.284L1160.89 0H1055.03L667.137 450.887L357.328 0H0L468.492 681.821L0 1226.37H105.866L515.491 750.218L842.672 1226.37H1200L714.137 519.284H714.163ZM569.165 687.828L521.697 619.934L144.011 79.6944H306.615L611.412 515.685L658.88 583.579L1055.08 1150.3H892.476L569.165 687.854V687.828Z">
                                        </path>
                                    </svg>
                                    <input id="x-link" class="form-control" type="text">
                                </div>
                            </div>
                            <div class="col-md-6">
                                <label class="form-label" for="github-link">GitHub link</label>
                                <div class="input-icon-field">
                                    <svg aria-hidden="true" class="input-icon" width="18" height="18"
                                        viewBox="0 0 18 18">
                                        <path
                                            d="M9 1a8 8 0 0 0-2.53 15.59c.4.07.55-.17.55-.38l-.01-1.49c-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82a7.4 7.4 0 0 1 4 0c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48l-.01 2.2c0 .21.15.46.55.38A8.01 8.01 0 0 0 9 1">
                                        </path>
                                    </svg>
                                    <input id="github-link" class="form-control" type="text">
                                </div>
                            </div>
                            <div class="col-md-6">
                                <label class="form-label" for="medium-link">Medium link</label>
                                <div class="input-icon-field">
                                    <svg aria-hidden="true" class="input-icon" width="18" height="18"
                                        viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                                        <path
                                            d="M4.21 0A4.201 4.201 0 0 0 0 4.21v15.58A4.201 4.201 0 0 0 4.21 24h15.58A4.201 4.201 0 0 0 24 19.79v-1.093c-.137.013-.278.02-.422.02-2.577 0-4.027-2.146-4.09-4.832a7.592 7.592 0 0 1 .022-.708c.093-1.186.475-2.241 1.105-3.022a3.885 3.885 0 0 1 1.395-1.1c.468-.237 1.127-.367 1.664-.367h.023c.101 0 .202.004.303.01V4.211A4.201 4.201 0 0 0 19.79 0Zm.198 5.583h4.165l3.588 8.435 3.59-8.435h3.864v.146l-.019.004c-.705.16-1.063.397-1.063 1.254h-.003l.003 10.274c.06.676.424.885 1.063 1.03l.02.004v.145h-4.923v-.145l.019-.005c.639-.144.994-.353 1.054-1.03V7.267l-4.745 11.15h-.261L6.15 7.569v9.445c0 .857.358 1.094 1.063 1.253l.02.004v.147H4.405v-.147l.019-.004c.705-.16 1.065-.397 1.065-1.253V6.987c0-.857-.358-1.094-1.064-1.254l-.018-.004zm19.25 3.668c-1.086.023-1.733 1.323-1.813 3.124H24V9.298a1.378 1.378 0 0 0-.342-.047Zm-1.862 3.632c-.1 1.756.86 3.239 2.204 3.634v-3.634z">
                                        </path>
                                    </svg>
                                    <input id="medium-link" class="form-control" type="text">
                                </div>
                            </div>
                        </div>
                    </div>

                    <h3 class="edit-section-title">Private information</h3>
                    <div class="card edit-card">
                        <label class="form-label" for="full-name">Full name</label>
                        <input id="full-name" class="form-control" type="text" maxlength="100">
                    </div>

                    <div class="edit-actions">
                        <button class="btn sign" type="submit">Save profile</button>
                        <button class="btn log" type="button">Cancel</button>
                    </div>
                </form>
            </section>

            <section v-if="activeTab === 'DeleteProfile'" id="delete-tab" class="delete-content">
                <div class="delete-heading">
                    <h2 class="h3 mb-0">Delete Profile</h2>
                </div>

                <div class="delete-description">
                    <p>Before confirming that you would like your profile deleted, we'd like to take a moment to explain
                        the implications of deletion:</p>
                    <ul>
                        <li>Deletion is irreversible, and you will have no way to regain any of your original content,
                            should this deletion be carried out and you change your mind later on.</li>
                        <li>Your questions and answers will remain on the site, but will be disassociated and anonymized
                            and will not indicate your authorship even if
                            you later return to the site.</li>
                    </ul>

                    <p>Confirming deletion will only delete your profile on Stack Underflow - it will not affect any of
                        your other profiles on the Stack Exchange network. If you want to delete multiple profiles,
                        you'll need to visit each site separately and request deletion of those individual profiles.</p>
                </div>

                <form @submit.prevent>
                    <fieldset class="border-0 p-0 mb-4">
                        <div class="form-check d-flex align-items-start">
                            <input id="delete-terms" v-model="deleteTermsAccepted" class="form-check-input mt-1"
                                type="checkbox">
                            <label class="form-check-label ms-2" for="delete-terms">
                                I have read the information stated above and understand the implications of having my
                                profile deleted. I wish to proceed with the deletion of my profile.
                            </label>
                        </div>
                    </fieldset>
                    <button class="btn btn-danger" type="submit" :disabled="!deleteTermsAccepted">Delete
                        profile</button>
                </form>
            </section>
        </main>
    </div>
</template>

<style scoped>
.settings-layout {
    display: flex;
    align-items: flex-start;
    gap: 32px;
}

.settings-sidebar {
    flex: 0 0 190px;
}

.settings-content {
    flex: 1;
    min-width: 0;
}

.settings_title {
    font-size: 11px;
    font-weight: bold;
    padding: 6px;
    text-transform: uppercase;
}

.settings-nav {
    flex: 0 0 160px;
}

.settings-nav .nav-item {
    width: 127px;
}

.settings-nav-link {
    width: 183px;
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

.settings-nav-link:hover {
    color: hsl(210, 8%, 15%);
    background-color: hsl(210, 8%, 95%);
}

.settings-nav-link.active {
    color: white;
    background-color: hsl(27, 90.4%, 55.1%);
    font-weight: 600;
}

.delete-heading {
    margin-bottom: 24px;
    padding-bottom: 16px;
    border-bottom: 1px solid hsl(210, 8%, 85%);
}

.delete-content {
    color: hsl(210, 8%, 25%);
    font-size: 14px;
    line-height: 1.5;
}

.edit-content {
    color: hsl(210, 8%, 25%);
    font-size: 14px;
}

.edit-heading {
    margin-bottom: 24px;
    padding-bottom: 16px;
    border-bottom: 1px solid hsl(210, 8%, 85%);
}

.edit-section-title {
    margin-bottom: 8px;
    font-size: 16px;
}

.edit-card {
    margin-bottom: 32px;
    padding: 24px;
    border-color: hsl(210, 8%, 85%);
    border-radius: 6px;
}

.profile-avatar {
    width: 164px;
    height: 164px;
    border-radius: 5px;
    object-fit: cover;
}

.about-textarea {
    resize: vertical;
}

.edit-content .form-label {
    margin-bottom: 4px;
    font-weight: 600;
}

.input-icon-field {
    position: relative;
}

.input-icon {
    position: absolute;
    top: 50%;
    left: 12px;
    width: 18px;
    height: 18px;
    transform: translateY(-50%);
    color: hsl(210, 8%, 45%);
    fill: currentColor;
    pointer-events: none;
}

.input-icon-field .form-control {
    padding-left: 38px;
}

.edit-content .btn {
    font-size: 13px;
}

.edit-actions {
    display: flex;
    margin-left: 5px;
}

.edit-actions .btn {
    height: 32px;
    display: flex;
    align-items: center;
    margin: 0 2px;
    border: none;
    font-size: 13px !important;
}

.edit-actions .btn.log {
    background-color: hsl(205.3, 46.3%, 92%);
    color: hsl(205, 46%, 32%);
}

.edit-actions .btn.log:hover {
    background-color: hsl(205, 57%, 81%);
    color: hsl(205, 46%, 32%);
}

.edit-actions .btn.sign {
    background-color: hsl(206, 100%, 52%);
    color: white;
}

.edit-actions .btn.sign:hover {
    background-color: hsl(206, 100%, 40%);
    color: white;
}

.delete-description p {
    margin-bottom: 16px;
}

.delete-description ul {
    margin-bottom: 16px;
    padding-left: 24px;
}

.delete-description li {
    margin-bottom: 8px;
}

.delete-description li:last-child {
    margin-bottom: 0;
}

.delete-content .btn {
    font-size: 13px;
}
</style>