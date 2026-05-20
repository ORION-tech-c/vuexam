// i18n.js — sets up internationalization (multiple language support)
// vue-i18n allows using {{ t('key') }} in templates to show translated text

import {createI18n} from "vue-i18n";
import en from "./locales/en.json"; // English translations
import es from "./locales/es.json"; // Spanish translations

const i18n = createI18n({
    legacy: false,      // use Composition API mode (required when using <script setup>)
    locale: 'en',       // default language when the app starts
    fallbackLocale: 'en', // if a key is missing in the current language, fall back to English
    messages: { en, es }  // register both translation files; key = locale code used in locale switcher
});

export default i18n;
