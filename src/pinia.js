// pinia.js — creates the Pinia instance for global state management
// Pinia is Vue's official store library — replaces Vuex
// Stores defined with defineStore() share state across all components

import {createPinia} from "pinia";

// createPinia() initializes the store system — registered in main.js with .use(pinia)
const pinia = createPinia();

export default pinia;
