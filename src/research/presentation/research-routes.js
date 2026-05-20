// research-routes.js — defines the child routes for the /research path
// These are registered as children of the '/research' route in router.js
// Full URL: /research + 'items/new' = /research/items/new

// Lazy-loaded: the component file is only downloaded when the user visits this route
// Syntax: () => import('...') is a dynamic import that returns a Promise
const newResearchItem = () => import('./views/new-research-item.vue');

const researchRoutes = [
    {
        path: 'items/new',              // relative path — combined with parent '/research' → '/research/items/new'
        name: 'research-item-new',      // named route — used with router.push({ name: 'research-item-new' })
        component: newResearchItem,     // view to render when this route is active
        meta: { title: 'New Research Item' } // used by router.beforeEach to set the browser tab title
    }
];

export default researchRoutes;
