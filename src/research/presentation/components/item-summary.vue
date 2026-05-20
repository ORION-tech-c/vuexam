<script setup>
// item-summary.vue — a reusable card component that displays a single Research Item
// It is NOT a view (no route points to it) — it is included as a child inside home.vue
// Receives data via props: the item itself and its parent collection

import { useI18n } from "vue-i18n";
const { t } = useI18n();

// defineProps declares what data this component expects from its parent
// item: the ResearchItem object (required — the card cannot render without it)
// collection: the Collection the item belongs to (optional — may be null if not loaded yet)
const props = defineProps({
  item:       { type: Object, required: true },
  collection: { type: Object, default: null }  // default: null means parent can omit this prop
})
</script>

<template>
  <!--
    pv-card: PrimeVue card with named template slots:
      #header  → top section (title area)
      #content → main body
      #footer  → bottom strip
    aria-label is an accessibility attribute — read by screen readers
  -->
  <pv-card aria-label="Research Item Summary">

    <!-- HEADER: shows the publication title in bold -->
    <template #header>
      <div class="p-3 font-bold">{{ item.recordTitle }}</div>
    </template>

    <!-- CONTENT: shows scientific area, collection name, and when it was saved -->
    <template #content>
      <p>
        <strong>{{ t('research-item-summary.scientific-area') }}</strong>
        {{ item.scientificArea }}
      </p>
      <p>
        <strong>{{ t('research-item-summary.collection') }}</strong>
        <!--
          collection?.name — optional chaining: if collection is null/undefined, returns undefined
          ?? '-'           — nullish coalescing: shows '-' if the left side is null or undefined
          Together they safely handle the case where the collection hasn't loaded yet
        -->
        {{ collection?.name ?? '-' }}
      </p>
      <p>
        <strong>{{ t('research-item-summary.registered-at') }}</strong>
        {{ item.registeredAt }}
      </p>
    </template>

    <!-- FOOTER: shows publication year and journal title in a single line -->
    <template #footer>
      <span>{{ item.publicationYear }} · {{ item.journalTitle }}</span>
    </template>

  </pv-card>
</template>
