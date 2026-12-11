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
                edit profile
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
                            (the author will be listed as "user30072509") and will not indicate your authorship even if
                            you later return to the site.</li>
                    </ul>

                    <p>Confirming deletion will only delete your profile on Stack Overflow - it will not affect any of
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

@media (max-width: 767.98px) {
    .settings-layout {
        flex-direction: column;
        gap: 16px;
    }

    .settings-sidebar,
    .settings-content {
        width: 100%;
    }
}
</style>