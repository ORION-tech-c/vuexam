<script setup>
// App.vue is the ROOT component — the first thing Vue mounts into index.html's <div id="app">
// It simply renders Layout, which contains the toolbar and <router-view>
import Layout from './shared/presentation/components/layout.vue'
</script>

<template>
  <!-- Layout wraps the entire app: toolbar on top + the current route's view below -->
  <Layout />
</template>
