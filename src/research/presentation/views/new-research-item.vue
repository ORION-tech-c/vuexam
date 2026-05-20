<script setup>
// new-research-item.vue — the form view at /research/items/new
// Lets the user pick a scientific area, then select a publication from Europe PMC,
// and save it as a new Research Item linked to the matching collection

import { ref, watch } from 'vue'
import { useI18n } from 'vue-i18n'
import { useRouter } from 'vue-router'
import useResearchStore from '../../application/research.store.js'
import useScientificCatalogStore from '../../../scientific-catalog/application/scientific-catalog.store.js'
// Item is the domain entity class — we create an instance to pass to the store
import { Item } from '../../domain/model/item.entity.js'

const { t } = useI18n()
const router = useRouter()
const researchStore = useResearchStore()
const catalogStore  = useScientificCatalogStore()

// Destructure store values directly — SCIENTIFIC_AREAS, records, loading are reactive refs from Pinia
// fetchRecordsByArea is an action function; we call it when the area selection changes
const { SCIENTIFIC_AREAS, records, loading, fetchRecordsByArea } = catalogStore

// ref({ ... }) creates a reactive form object — when its properties change, the template re-renders
// scientificArea: the chosen area string (e.g. 'physics')
// selectedRecord: the full ResearchRecord object chosen from the dropdown
const form = ref({
  scientificArea: null,
  selectedRecord: null
})

// ref('') for the error message — shown in the template when validation fails
const errorMsg = ref('')

// watch(source, callback) — runs the callback whenever the watched value changes
// () => form.value.scientificArea is a "getter function" — watches this specific nested property
// (newArea) is the new value after the change
// When the user picks a different area: clear the record selection and fetch new records from Europe PMC
watch(() => form.value.scientificArea, (newArea) => {
  if (newArea) {
    form.value.selectedRecord = null  // reset record so the user must pick one for the new area
    fetchRecordsByArea(newArea)        // triggers API call → catalogStore.records updates → dropdown refreshes
  }
})

// Ensure collections and items are pre-loaded before the user submits
// These checks prevent redundant API calls if the user already visited /home
if (!researchStore.collectionsLoaded) researchStore.fetchCollections()
if (!researchStore.itemsLoaded)       researchStore.fetchItems()

// Called when the form is submitted
const create = () => {
  errorMsg.value = ''  // clear any previous error

  const area   = form.value.scientificArea
  const record = form.value.selectedRecord

  // Guard: both fields must be selected before proceeding
  if (!area || !record) return

  // Look up the collection whose scientificArea matches the selected area
  // Business rule: exactly one collection per area exists in the database
  const collection = researchStore.getCollectionByArea(area)
  if (!collection) { errorMsg.value = 'No collection found for this area.'; return }

  // Business rule: a record cannot be registered in the same collection twice
  // isDuplicateRecord checks existing items in the store for the same collectionId + recordId pair
  if (researchStore.isDuplicateRecord(collection.id, record.id)) {
    errorMsg.value = t('new-research-item.duplicate-error')
    return
  }

  // Build the new domain entity — id is omitted so json-server auto-generates it
  // new Date().toISOString() produces a timestamp like "2025-05-19T10:30:00.000Z"
  const newItem = new Item({
    collectionId:    collection.id,
    scientificArea:  area,
    recordId:        record.id,          // from Europe PMC
    recordTitle:     record.title,       // from Europe PMC
    journalTitle:    record.journalTitle,
    publicationYear: record.publicationYear,
    registeredAt:    new Date().toISOString()  // auto-set at creation time
  })

  researchStore.addItem(newItem)  // POST to json-server, then appends to store.items
  navigateHome()
}

// Navigates to the home route using the named route — avoids hardcoding the path string
const navigateHome = () => router.push({ name: 'home' })
</script>

<template>
  <div class="p-4">
    <h1>{{ t('new-research-item.title') }}</h1>
    <h2>{{ t('new-research-item.subtitle') }}</h2>

    <!--
      @submit.prevent="create":
        @submit → listens for the form's submit event
        .prevent → calls event.preventDefault() so the browser doesn't reload the page
        create  → our handler function defined above
    -->
    <form @submit.prevent="create">

      <!-- Step 1: Select a scientific area -->
      <div class="field mb-3">
        <label for="area">{{ t('new-research-item.scientific-area') }}</label>
        <!--
          pv-select: PrimeVue dropdown component
          v-model="form.scientificArea" — two-way binding: reads and writes form.scientificArea
          :options="SCIENTIFIC_AREAS"  — the colon (:) means this is a dynamic prop (evaluates JS)
            → passes the array ['physics', 'biochemistry', ...] as the dropdown options
        -->
        <pv-select
          id="area"
          v-model="form.scientificArea"
          :options="SCIENTIFIC_AREAS"
          class="w-full"
          aria-label="Select scientific area"
        />
      </div>

      <!--
        Step 2: Select a publication from Europe PMC — only shown after an area is selected
        v-if="form.scientificArea" renders this block only when the area is non-null
      -->
      <div class="field mb-3" v-if="form.scientificArea">
        <label for="record">{{ t('new-research-item.record') }}</label>
        <!--
          optionLabel="title" — tells pv-select which property to display in the dropdown list
            → each option is a ResearchRecord object; we show record.title as the visible text
          :loading="loading"  — shows a spinner inside the dropdown while Europe PMC is fetching
        -->
        <pv-select
          id="record"
          v-model="form.selectedRecord"
          :options="records"
          optionLabel="title"
          :loading="loading"
          class="w-full"
          aria-label="Select research record"
        />
      </div>

      <!-- Error message: only shown when errorMsg is non-empty (v-if falsy check) -->
      <p v-if="errorMsg" class="text-red-500">{{ errorMsg }}</p>

      <!--
        pv-button with type="submit" triggers the form's @submit.prevent="create"
        icon="pi pi-check" adds a checkmark icon (from PrimeIcons) before the label text
        :label="..." passes the translated string as the button label (dynamic prop)
      -->
      <pv-button type="submit" :label="t('new-research-item.create')" icon="pi pi-check" class="mr-2"/>

      <!--
        Cancel button: type is NOT "submit" so it doesn't trigger form submission
        @click="navigateHome" — plain click listener, calls navigateHome directly
        severity="secondary" — renders the button in a less prominent style
      -->
      <pv-button :label="t('new-research-item.cancel')" severity="secondary" @click="navigateHome"/>
    </form>
  </div>
</template>
