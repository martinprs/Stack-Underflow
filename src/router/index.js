import { createRouter, createWebHistory } from "vue-router";

import Home from "../pages/home.vue";
import Questions from "../pages/questions.vue";
import Tags from "../pages/tags.vue";
import SavesPage from "../pages/saves.vue";
import ProfilePage from "../pages/profile.vue";
import ProfileOverview from "../components/profile/profile.vue";
import ProfileActivity from "../components/profile/activity.vue";
import ProfileSaves from "../components/profile/saves.vue";
import ProfileSettings from "../components/profile/settings.vue";

const router = createRouter({
    history: createWebHistory(import.meta.env.BASE_URL),
    routes: [
        { path: "/", component: Home },
        { path: "/questions", component: Questions },
        { path: "/tags", component: Tags },
        { path: "/saves", component: SavesPage },
        {
            path: "/profile",
            component: ProfilePage,
            children: [
                { path: "", name: "profile", component: ProfileOverview },
                { path: "activity", name: "profile-activity", component: ProfileActivity },
                { path: "saves", name: "profile-saves", component: ProfileSaves },
                { path: "settings", name: "profile-settings", component: ProfileSettings },
            ],
        },
    ],
});

export default router;