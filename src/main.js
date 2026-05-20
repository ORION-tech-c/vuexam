// main.js — entry point of the Vue application
// This file creates the app, registers all plugins and global components, then mounts it to the DOM

import { createApp } from 'vue'
import './style.css'                        // global CSS styles
import App from './app.vue'                 // root component
import i18n from "./i18n.js";              // internationalization (EN/ES translations)
import 'primeflex/primeflex.css';           // PrimeFlex utility classes (like Tailwind: p-4, grid, col-6...)
import 'primeicons/primeicons.css';         // PrimeIcons icon font (pi pi-check, pi pi-home...)
import Material from '@primeuix/themes/material'; // Material Design theme for PrimeVue components
import PrimeVue from 'primevue/config';     // PrimeVue plugin (registers the UI library)

// Import individual PrimeVue components — only import what you use
import {
    Button, Card, Checkbox, Column, ConfirmationService, ConfirmDialog,
    DataTable, Dialog, DialogService, Drawer, FileUpload, FloatLabel,
    IconField, InputIcon, InputNumber, InputText, Menu, Rating, Row,
    Select, SelectButton, Tag, Textarea, Toast, ToastService, Toolbar, Tooltip
} from "primevue";

import router from "./router.js";  // Vue Router — manages URL navigation between views
import pinia from "./pinia.js";    // Pinia — global state management (stores)

// createApp(App) creates the Vue application with App.vue as the root
// .use(...) registers plugins globally so every component can access them
// .component('pv-name', Component) registers PrimeVue components globally with a custom tag name
//   → allows using <pv-button> instead of <Button> anywhere in the app without importing
// .mount('#app') attaches the app to the <div id="app"> element in index.html
createApp(App)
    .use(i18n)                                              // enables {{ t('key') }} in all components
    .use(PrimeVue, {theme: { preset: Material}, ripple: true}) // activates Material theme + click ripple effect
    .use(ConfirmationService)                               // enables confirmation dialogs
    .use(DialogService)                                     // enables programmatic dialog opening
    .use(ToastService)                                      // enables toast notifications
    .component('pv-button',         Button)
    .component('pv-card',           Card)
    .component('pv-column',         Column)
    .component('pv-confirm-dialog', ConfirmDialog)
    .component('pv-checkbox',       Checkbox)
    .component('pv-data-table',     DataTable)
    .component('pv-dialog',         Dialog)
    .component('pv-select',         Select)
    .component('pv-select-button',  SelectButton)
    .component('pv-file-upload',    FileUpload)
    .component('pv-float-label',    FloatLabel)
    .component('pv-icon-field',     IconField)
    .component('pv-input-icon',     InputIcon)
    .component('pv-input-text',     InputText)
    .component('pv-input-number',   InputNumber)
    .component('pv-menu',           Menu)
    .component('pv-rating',         Rating)
    .component('pv-row',            Row)
    .component('pv-drawer',         Drawer)
    .component('pv-tag',            Tag)
    .component('pv-textarea',       Textarea)
    .component('pv-toolbar',        Toolbar)
    .component('pv-toast',          Toast)
    .directive('tooltip',           Tooltip) // v-tooltip directive — shows tooltip on hover
    .use(router)
    .use(pinia)
    .mount('#app')
