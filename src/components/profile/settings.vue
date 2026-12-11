<script setup>
import { ref } from "vue";

const activeTab = ref("EditProfile");
</script>

<template>
    <div class="settings-layout align-items-start">
        <h1 class="settings_title">Personal information</h1>
        <nav class="settings-nav d-none d-lg-block" aria-label="settings">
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
    </div>

    <section v-if="activeTab === 'EditProfile'" id="edit-tab" class="edit-conent">
        edit profile
    </section>

    <section v-if="activeTab === 'DeleteProfile'" id="edit-tab" class="edit-conent">
        delete profile
    </section>
</template>

<style scoped>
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
</style>