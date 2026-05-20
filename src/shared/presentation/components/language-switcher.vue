<script setup>
// language-switcher.vue — renders a toggle button group to switch the app language (EN / ES)
// Changing 'locale' from vue-i18n automatically re-renders all {{ t('...') }} calls in the app

import {useI18n} from "vue-i18n";

// locale: the currently active language code (e.g. 'en' or 'es') — reactive, changing it switches the language
// availableLocales: array of all registered locales from i18n.js — ['en', 'es']
const { locale, availableLocales } = useI18n();
</script>

<template>
  <!--
    pv-select-button: renders a group of toggle buttons, one per option
    v-model="locale" — two-way binding: reads and writes the current locale
      → when the user clicks 'ES', locale becomes 'es' and all translations update instantly
    :options="availableLocales" — dynamic prop binding, passes the ['en', 'es'] array as the button options
  -->
  <pv-select-button v-model="locale" :options="availableLocales">
    <!--
      #option="slotProps" — named slot with slot props; PrimeVue passes the current option value via slotProps
      slotProps.option is the locale string ('en' or 'es')
      .toUpperCase() converts it to 'EN' or 'ES' for display
    -->
    <template #option="slotProps">
      <span>{{ slotProps.option.toUpperCase() }}</span>
    </template>
  </pv-select-button>
</template>
