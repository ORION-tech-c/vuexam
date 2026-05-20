<script setup>
// page-not-found.vue — shown for any URL that doesn't match a defined route (404 page)
// The catch-all route '/:pathMatch(.*)*' in router.js points here

import {useRouter} from "vue-router";
import {useI18n} from "vue-i18n";

const router = useRouter();

// router.currentRoute.value.fullPath gives the full URL the user tried to visit (e.g. '/bad/path')
// We capture it at component creation time to show in the error message
const unavailableRoute = router.currentRoute.value.fullPath;

const { t } = useI18n();
</script>

<template>
  <div class="align-content-start justify-content-start m-4">
    <h1>{{ t('page-not-found.title') }}</h1>

    <!--
      t('key', { param: value }) — passes variables into the translation string
      en.json has: "content": "The path {unavailable-route} is not available."
      Vue i18n replaces {unavailable-route} with the actual bad URL path
    -->
    <p>{{ t('page-not-found.content', { 'unavailable-route': unavailableRoute }) }}</p>

    <!-- router-link navigates back to home without a full page reload -->
    <router-link to="/home">{{ t('page-not-found.go-home') }}</router-link>
  </div>
</template>

<style scoped>
</style>
