<script setup>
// home.vue — the main page shown at /home
// Displays the user's saved research items as a grid of cards
// Fetches collections and items from the store on mount if not already loaded

import {useI18n} from "vue-i18n";
import { onMounted, toRefs } from "vue";
import useResearchStore from "../../../research/application/research.store.js";
import ItemSummary from "../../../research/presentation/components/item-summary.vue";

const { t } = useI18n();

// useResearchStore() returns the shared Pinia store instance
const store = useResearchStore();

// toRefs(store) converts each store property into an individual ref so they can be destructured
// Without toRefs, destructuring would lose reactivity (the variables wouldn't update when store changes)
// items, itemsLoaded, collections are now reactive refs — the template auto-updates when they change
const { items, itemsLoaded, collections } = toRefs(store);

// onMounted runs once after the component is added to the DOM
// Guards with 'if not loaded' prevent redundant network requests when navigating back to this page
onMounted(() => {
  if (!store.collectionsLoaded) store.fetchCollections();
  if (!store.itemsLoaded) store.fetchItems();
});
</script>

<template>
  <div class="p-4">
    <h1>{{t('home.title')}}</h1>
    <p>{{t('home.content')}}</p>
    <h2>{{t('home.my-records')}}</h2>

    <!-- v-if / v-else-if / v-else: conditional rendering — only one block renders at a time -->

    <!-- Show loading message while the API request is in progress -->
    <div v-if="!itemsLoaded">Loading...</div>

    <!-- Show empty message if the fetch completed but returned no items -->
    <div v-else-if="items.length === 0">
      <p>{{t('home.empty')}}</p>
    </div>

    <!-- Show the grid of item cards once items are loaded and non-empty -->
    <div v-else class="grid">
      <!--
        v-for="item in items" — loops over the items array, creating one <div> per item
        :key="item.id" — unique identifier for Vue's virtual DOM diffing (required for v-for)
        col-12 md:col-6 — PrimeFlex: full width on small screens, half width on medium+ screens
      -->
      <div
        v-for="item in items"
        :key="item.id"
        class="col-12 md:col-6"
      >
        <!--
          Pass the item and its matching collection to the card component
          collections.find(...) looks up the Collection whose id matches this item's collectionId
          The result may be undefined if the collection isn't loaded yet — item-summary handles that with ?.
        -->
        <item-summary
          :item="item"
          :collection="collections.find(c => c.id === item.collectionId)"
        />
      </div>
    </div>
  </div>
</template>
