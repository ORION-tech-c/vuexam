// router.js — defines all URL routes of the application
// Vue Router maps each URL path to a specific view component

import { createRouter, createWebHistory } from "vue-router";
import Home from "./shared/presentation/views/home.vue";
import researchRoutes from "./research/presentation/research-routes.js";

// Lazy-loaded component: () => import(...) means the file is only downloaded
// when the user actually navigates to that route — improves initial load time
const pageNotFound = () => import('./shared/presentation/views/page-not-found.vue');

const routes = [
    // Each route object: path = URL, name = identifier, component = view to render
    { path: '/home',             name: 'home',      component: Home,         meta: { title: 'Home' } },

    // 'children' means researchRoutes are nested under /research
    // so a child with path 'items/new' becomes /research/items/new
    { path: '/research',         name: 'research',  children: researchRoutes },

    // Redirect: visiting '/' automatically sends user to '/home'
    { path: '/',                 redirect: '/home' },

    // Catch-all route: '/:pathMatch(.*)*' matches any URL not defined above → shows 404 page
    // The (.*) is a regex that matches any characters; * after means "zero or more path segments"
    { path: '/:pathMatch(.*)*',  name: 'not-found', component: pageNotFound, meta: { title: 'Page Not Found' } }
];

// createWebHistory uses the browser's History API (clean URLs like /home instead of /#/home)
const router = createRouter({
    history: createWebHistory(import.meta.env.BASE_URL),
    routes: routes,
});

// beforeEach runs before every route change — used here to update the browser tab title
// 'to' is the route the user is navigating TO
// to.meta['title'] ?? '' → if the route has no title in meta, use empty string instead of "undefined"
// ?? is the "nullish coalescing" operator: returns right side if left side is null or undefined
router.beforeEach((to) => {
    document.title = `CERN Research - ${to.meta['title'] ?? ''}`;
});

export default router;
