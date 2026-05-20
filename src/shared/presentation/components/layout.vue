<script setup>
// layout.vue — the main shell of the app, rendered by App.vue
// Contains the top toolbar (navigation + language switcher) and the <router-view> where pages appear

import LanguageSwitcher from "./language-switcher.vue";
import {useI18n} from "vue-i18n";

// t() is the translation function — t('toolbar.title') looks up the key in en.json or es.json
const { t } = useI18n();

// Read logo URL from .env.development — stored in /public/cern-logo.svg and referenced as '/cern-logo.svg'
const logoUrl = import.meta.env.VITE_CERN_LOGO_URL
</script>

<template>
  <!-- pv-toast must be in the layout so toast notifications work from any page -->
  <pv-toast/>

  <div class="header">
    <!-- pv-toolbar: PrimeVue toolbar with three named slots: #start (left), #center (middle), #end (right) -->
    <!-- bg-primary applies the primary theme color as background -->
    <pv-toolbar class="bg-primary" role="banner">

      <template #start>
        <!-- :src="logoUrl" is Vue's dynamic binding syntax — equivalent to src="{{ logoUrl }}" but reactive -->
        <img :src="logoUrl" alt="CERN Logo" height="40" aria-label="CERN Logo" />
        <span class="ml-2 font-bold">{{t('toolbar.title')}}</span>
      </template>

      <template #center>
        <!-- router-link renders as an <a> tag but navigates without reloading the page -->
        <router-link to="/home" class="mr-3">{{ t('toolbar.home') }}</router-link>
        <router-link to="/research/items/new" class="mr-3">{{ t('toolbar.new-research-item') }}</router-link>
      </template>

      <template #end>
        <!-- language-switcher component renders the EN/ES toggle buttons -->
        <language-switcher/>
      </template>

    </pv-toolbar>
  </div>

  <!-- router-view renders the component matched by the current URL route -->
  <!-- e.g. visiting /home renders home.vue here; visiting /research/items/new renders new-research-item.vue -->
  <div class="main-content">
    <router-view/>
  </div>
</template>

<style scoped>
/* scoped: these styles only apply to this component, not children */
.header { position: absolute; left: 0; top: 0; width: 100%; }
.main-content { margin-top: 64px; } /* pushes content below the fixed toolbar */
</style>
