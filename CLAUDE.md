# 🧪 EXAM GUIDE — CERN Research Collections (Vue.js)
> Based on the **learning-center** project patterns. Tomorrow's exam will be the same structure but using Vue.js + PrimeVue instead of Angular.

---

## ⚡ STEP 0 — Create the Project (first 5 min)

```bash
npm create vite@latest ea11881u<YOUR_CODE> -- --template vue
cd ea11881u<YOUR_CODE>
npm install vue-router pinia vue-i18n axios primevue primeicons primeflex @primeuix/themes
```

Replace `<YOUR_CODE>` with your student code in lowercase.

---

## 📁 FOLDER STRUCTURE (copy exactly from learning-center)

```
src/
├── app.vue
├── main.js
├── i18n.js
├── pinia.js
├── router.js
├── style.css
├── locales/
│   ├── en.json
│   └── es.json
│
├── shared/
│   ├── infrastructure/
│   │   ├── base-api.js
│   │   └── base-endpoint.js
│   └── presentation/
│       ├── components/
│       │   ├── layout.vue            ← toolbar + <router-view>
│       │   └── language-switcher.vue
│       └── views/
│           ├── home.vue              ← /home
│           └── page-not-found.vue   ← 404
│
├── research/                         ← bounded context: research items & collections
│   ├── domain/
│   │   └── model/
│   │       ├── research-collection.entity.js
│   │       └── research-item.entity.js
│   ├── infrastructure/
│   │   ├── research-api.js
│   │   ├── research-collection.assembler.js
│   │   └── research-item.assembler.js
│   ├── application/
│   │   └── research.store.js
│   └── presentation/
│       ├── research-routes.js
│       ├── views/
│       │   └── new-research-item.vue    ← /research/items/new
│       └── components/
│           └── research-item-summary.vue ← card (NOT a view, included in home)
│
└── scientific-catalog/               ← bounded context: Europe PMC API
    ├── domain/
    │   └── model/
    │       └── research-record.entity.js
    ├── infrastructure/
    │   ├── scientific-catalog-api.js
    │   └── research-record.assembler.js
    └── application/
        └── scientific-catalog.store.js

server/
└── db.json   ← provided by exam, json-server fake API
```

---

## 🌐 ENVIRONMENT VARIABLES

**`.env.development`**
```env
VITE_PLATFORM_API_URL=http://localhost:3000
VITE_RESEARCH_COLLECTIONS_ENDPOINT_PATH=/research-collections
VITE_RESEARCH_ITEMS_ENDPOINT_PATH=/research-items
VITE_EUROPE_PMC_API_URL=https://www.ebi.ac.uk/europepmc/webservices/rest
VITE_CERN_LOGO_URL=https://img.logo.dev/cern.ch?token=pk_X-1ZokRRSHqFdHTv8urOpQ
```

---

## 📦 main.js (copy from learning-center, adapt imports)

```js
import { createApp } from 'vue'
import './style.css'
import App from './app.vue'
import i18n from './i18n.js'
import 'primeflex/primeflex.css'
import 'primeicons/primeicons.css'
import Material from '@primeuix/themes/material'
import PrimeVue from 'primevue/config'
import {
  Button, Card, Select, SelectButton, InputText,
  Toolbar, Toast, ToastService, Tag, FloatLabel
} from 'primevue'
import router from './router.js'
import pinia from './pinia.js'

createApp(App)
  .use(i18n)
  .use(PrimeVue, { theme: { preset: Material }, ripple: true })
  .use(ToastService)
  .component('pv-button',        Button)
  .component('pv-card',          Card)
  .component('pv-select',        Select)
  .component('pv-select-button', SelectButton)
  .component('pv-input-text',    InputText)
  .component('pv-toolbar',       Toolbar)
  .component('pv-toast',         Toast)
  .component('pv-tag',           Tag)
  .component('pv-float-label',   FloatLabel)
  .use(router)
  .use(pinia)
  .mount('#app')
```

---

## 🔀 router.js

```js
import { createRouter, createWebHistory } from 'vue-router'
import Home from './shared/presentation/views/home.vue'
import researchRoutes from './research/presentation/research-routes.js'

const pageNotFound = () => import('./shared/presentation/views/page-not-found.vue')

const routes = [
  { path: '/home',             name: 'home',        component: Home,         meta: { title: 'Home' } },
  { path: '/research',         name: 'research',    children: researchRoutes },
  { path: '/',                 redirect: '/home' },
  { path: '/:pathMatch(.*)*',  name: 'not-found',   component: pageNotFound, meta: { title: 'Page Not Found' } }
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes
})

router.beforeEach((to, from, next) => {
  document.title = `CERN Research - ${to.meta['title'] ?? ''}`
  return next()
})

export default router
```

---

## 📍 research/presentation/research-routes.js

```js
const newResearchItem = () => import('./views/new-research-item.vue')

const researchRoutes = [
  { path: 'items/new', name: 'research-items-new', component: newResearchItem, meta: { title: 'New Research Item' } }
]

export default researchRoutes
```

> **Full path** becomes `/research/items/new` — exactly as required.

---

## 🌍 i18n.js (identical to learning-center)

```js
import { createI18n } from 'vue-i18n'
import en from './locales/en.json'
import es from './locales/es.json'

const i18n = createI18n({
  legacy: false,
  locale: 'en',
  fallbackLocale: 'en',
  messages: { en, es }
})

export default i18n
```

---

## 🗣️ locales/en.json

```json
{
  "toolbar": {
    "title": "European Laboratory for Particle Physics",
    "home": "Home",
    "new-research-item": "New Research Item"
  },
  "home": {
    "title": "Home",
    "content": "Scientific Research Record Management.",
    "my-records": "My Scientific Records",
    "empty": "Empty"
  },
  "research-item-summary": {
    "scientific-area": "Scientific Area",
    "collection": "Collection",
    "registered-at": "Registered At",
    "publication-year": "Publication Year",
    "journal-title": "Journal Title"
  },
  "new-research-item": {
    "title": "New Research Item",
    "subtitle": "Add Scientific Records to Your Collection",
    "scientific-area": "Scientific Area",
    "record": "Research Record",
    "create": "Create",
    "cancel": "Cancel",
    "duplicate-error": "This record is already registered in this collection."
  },
  "page-not-found": {
    "title": "Page Not Found",
    "content": "The path {unavailable-route} is not available.",
    "go-home": "Go Home"
  }
}
```

**locales/es.json** — same keys, translated values.

---

## 🏗️ SHARED INFRASTRUCTURE (copy verbatim from learning-center)

### shared/infrastructure/base-api.js
```js
import axios from 'axios'

const platformApi = import.meta.env.VITE_PLATFORM_API_URL

export class BaseApi {
  #http

  constructor() {
    this.#http = axios.create({
      baseURL: platformApi,
      headers: {
        'Content-Type': 'application/json',
        'Access-Control-Allow-Origin': '*'
      }
    })
  }

  get http() { return this.#http }
}
```

### shared/infrastructure/base-endpoint.js
```js
export class BaseEndpoint {
  constructor(baseApi, endpointPath) {
    this.http = baseApi.http
    this.endpointPath = endpointPath
  }

  getAll()             { return this.http.get(this.endpointPath) }
  getById(id)          { return this.http.get(`${this.endpointPath}/${id}`) }
  create(resource)     { return this.http.post(this.endpointPath, resource) }
  update(id, resource) { return this.http.put(`${this.endpointPath}/${id}`, resource) }
  delete(id)           { return this.http.delete(`${this.endpointPath}/${id}`) }
}
```

---

## 🧩 DOMAIN ENTITIES

### research/domain/model/research-collection.entity.js
```js
/**
 * Research Collection entity.
 * @class ResearchCollection
 */
export class ResearchCollection {
  constructor({ id = null, name = '', scientificArea = '' }) {
    this.id = id
    this.name = name
    this.scientificArea = scientificArea
  }
}
```

### research/domain/model/research-item.entity.js
```js
/**
 * Research Item entity.
 * @class ResearchItem
 */
export class ResearchItem {
  constructor({
    id = null,
    collectionId = null,
    scientificArea = '',
    recordId = '',
    recordTitle = '',
    journalTitle = '',
    publicationYear = '',
    registeredAt = ''
  }) {
    this.id = id
    this.collectionId = collectionId
    this.scientificArea = scientificArea
    this.recordId = recordId
    this.recordTitle = recordTitle
    this.journalTitle = journalTitle
    this.publicationYear = publicationYear
    this.registeredAt = registeredAt
  }
}
```

### scientific-catalog/domain/model/research-record.entity.js
```js
/**
 * Research Record entity from Europe PMC API.
 * @class ResearchRecord
 */
export class ResearchRecord {
  constructor({ id = '', title = '', authorString = '', journalTitle = '', publicationYear = '' }) {
    this.id = id
    this.title = title
    this.authorString = authorString
    this.journalTitle = journalTitle
    this.publicationYear = publicationYear
  }
}
```

---

## 🔌 INFRASTRUCTURE — APIs

### research/infrastructure/research-api.js
```js
import { BaseApi } from '../../shared/infrastructure/base-api.js'
import { BaseEndpoint } from '../../shared/infrastructure/base-endpoint.js'

const collectionsPath = import.meta.env.VITE_RESEARCH_COLLECTIONS_ENDPOINT_PATH
const itemsPath       = import.meta.env.VITE_RESEARCH_ITEMS_ENDPOINT_PATH

export class ResearchApi extends BaseApi {
  #collectionsEndpoint
  #itemsEndpoint

  constructor() {
    super()
    this.#collectionsEndpoint = new BaseEndpoint(this, collectionsPath)
    this.#itemsEndpoint       = new BaseEndpoint(this, itemsPath)
  }

  getCollections()        { return this.#collectionsEndpoint.getAll() }
  getResearchItems()      { return this.#itemsEndpoint.getAll() }
  createResearchItem(res) { return this.#itemsEndpoint.create(res) }
}
```

### scientific-catalog/infrastructure/scientific-catalog-api.js
```js
import axios from 'axios'

const europePmcUrl = import.meta.env.VITE_EUROPE_PMC_API_URL

/**
 * Infrastructure gateway for Europe PMC REST API.
 * @class ScientificCatalogApi
 */
export class ScientificCatalogApi {
  /**
   * Searches publications by scientific area.
   * @param {string} scientificArea
   * @returns {Promise<import('axios').AxiosResponse>}
   */
  searchByArea(scientificArea) {
    return axios.get(`${europePmcUrl}/search`, {
      params: { query: scientificArea, format: 'json' }
    })
  }
}
```

---

## 🔄 ASSEMBLERS

### research/infrastructure/research-collection.assembler.js
```js
import { ResearchCollection } from '../domain/model/research-collection.entity.js'

export class ResearchCollectionAssembler {
  static toEntityFromResource(resource) {
    return new ResearchCollection({ ...resource })
  }

  static toEntitiesFromResponse(response) {
    if (response.status !== 200) return []
    const resources = Array.isArray(response.data) ? response.data : []
    return resources.map(r => this.toEntityFromResource(r))
  }
}
```

### research/infrastructure/research-item.assembler.js
```js
import { ResearchItem } from '../domain/model/research-item.entity.js'

export class ResearchItemAssembler {
  static toEntityFromResource(resource) {
    return new ResearchItem({ ...resource })
  }

  static toEntitiesFromResponse(response) {
    if (response.status !== 200) return []
    const resources = Array.isArray(response.data) ? response.data : []
    return resources.map(r => this.toEntityFromResource(r))
  }
}
```

### scientific-catalog/infrastructure/research-record.assembler.js
```js
import { ResearchRecord } from '../domain/model/research-record.entity.js'

/**
 * Maps Europe PMC API response objects to ResearchRecord domain entities.
 * NOTE: API uses 'pubYear' → mapped to 'publicationYear' in domain.
 * @class ResearchRecordAssembler
 */
export class ResearchRecordAssembler {
  static toEntityFromResource(resource) {
    return new ResearchRecord({
      id: resource.id,
      title: resource.title,
      authorString: resource.authorString,
      journalTitle: resource.journalTitle,
      publicationYear: resource.pubYear  // ← API name ≠ domain name
    })
  }

  static toEntitiesFromResponse(response) {
    if (response.status !== 200) return []
    const results = response.data?.resultList?.result ?? []
    return results.map(r => this.toEntityFromResource(r))
  }
}
```

---

## 🗃️ STORES (Pinia)

### research/application/research.store.js
```js
import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { ResearchApi } from '../infrastructure/research-api.js'
import { ResearchCollectionAssembler } from '../infrastructure/research-collection.assembler.js'
import { ResearchItemAssembler } from '../infrastructure/research-item.assembler.js'

const researchApi = new ResearchApi()

const useResearchStore = defineStore('research', () => {
  const collections   = ref([])
  const researchItems = ref([])
  const errors        = ref([])
  const collectionsLoaded   = ref(false)
  const researchItemsLoaded = ref(false)

  const researchItemsCount = computed(() => researchItems.value.length)

  function fetchCollections() {
    researchApi.getCollections()
      .then(response => {
        collections.value = ResearchCollectionAssembler.toEntitiesFromResponse(response)
        collectionsLoaded.value = true
      })
      .catch(err => errors.value.push(err))
  }

  function fetchResearchItems() {
    researchApi.getResearchItems()
      .then(response => {
        researchItems.value = ResearchItemAssembler.toEntitiesFromResponse(response)
        researchItemsLoaded.value = true
      })
      .catch(err => errors.value.push(err))
  }

  /** Returns the collection whose scientificArea matches. */
  function getCollectionByArea(scientificArea) {
    return collections.value.find(c => c.scientificArea === scientificArea)
  }

  /** Returns true if a recordId is already in the collection. */
  function isDuplicateRecord(collectionId, recordId) {
    return researchItems.value.some(
      item => item.collectionId === collectionId && item.recordId === recordId
    )
  }

  function addResearchItem(item) {
    researchApi.createResearchItem(item)
      .then(response => {
        const newItem = ResearchItemAssembler.toEntityFromResource(response.data)
        researchItems.value.push(newItem)
      })
      .catch(err => errors.value.push(err))
  }

  return {
    collections, researchItems, errors,
    collectionsLoaded, researchItemsLoaded, researchItemsCount,
    fetchCollections, fetchResearchItems,
    getCollectionByArea, isDuplicateRecord, addResearchItem
  }
})

export default useResearchStore
```

### scientific-catalog/application/scientific-catalog.store.js
```js
import { defineStore } from 'pinia'
import { ref } from 'vue'
import { ScientificCatalogApi } from '../infrastructure/scientific-catalog-api.js'
import { ResearchRecordAssembler } from '../infrastructure/research-record.assembler.js'

const catalogApi = new ScientificCatalogApi()

const useScientificCatalogStore = defineStore('scientificCatalog', () => {
  const records = ref([])
  const loading = ref(false)
  const errors  = ref([])

  const SCIENTIFIC_AREAS = ['physics', 'biochemistry', 'genomics', 'medicine', 'neuroscience', 'immunology']

  function fetchRecordsByArea(scientificArea) {
    loading.value = true
    records.value = []
    catalogApi.searchByArea(scientificArea)
      .then(response => {
        records.value = ResearchRecordAssembler.toEntitiesFromResponse(response)
      })
      .catch(err => errors.value.push(err))
      .finally(() => { loading.value = false })
  }

  return { records, loading, errors, SCIENTIFIC_AREAS, fetchRecordsByArea }
})

export default useScientificCatalogStore
```

---

## 🖥️ VIEWS

### shared/presentation/components/layout.vue
```vue
<script setup>
import LanguageSwitcher from './language-switcher.vue'
import { useI18n } from 'vue-i18n'
const { t } = useI18n()
const logoUrl = import.meta.env.VITE_CERN_LOGO_URL
</script>

<template>
  <pv-toast/>
  <div class="header">
    <pv-toolbar class="bg-primary" role="banner">
      <template #start>
        <img :src="logoUrl" alt="CERN Logo" height="40" aria-label="CERN Logo"/>
        <span class="ml-2 font-bold">{{ t('toolbar.title') }}</span>
      </template>
      <template #center>
        <router-link to="/home" class="mr-3">{{ t('toolbar.home') }}</router-link>
        <router-link to="/research/items/new">{{ t('toolbar.new-research-item') }}</router-link>
      </template>
      <template #end>
        <language-switcher/>
      </template>
    </pv-toolbar>
  </div>
  <div class="main-content">
    <router-view/>
  </div>
</template>

<style scoped>
.header { position: absolute; left: 0; top: 0; width: 100%; }
.main-content { margin-top: 64px; }
</style>
```

### shared/presentation/components/language-switcher.vue (identical to learning-center)
```vue
<script setup>
import { useI18n } from 'vue-i18n'
const { locale, availableLocales } = useI18n()
</script>

<template>
  <pv-select-button v-model="locale" :options="availableLocales">
    <template #option="slotProps">
      <span>{{ slotProps.option.toUpperCase() }}</span>
    </template>
  </pv-select-button>
</template>
```

### shared/presentation/views/home.vue
```vue
<script setup>
import { useI18n } from 'vue-i18n'
import { onMounted, toRefs } from 'vue'
import useResearchStore from '../../../research/application/research.store.js'
import ResearchItemSummary from '../../../research/presentation/components/item-summary.vue'

const { t } = useI18n()
const store = useResearchStore()
const { researchItems, researchItemsLoaded, collections } = toRefs(store)

onMounted(() => {
  if (!store.collectionsLoaded) store.fetchCollections()
  if (!store.researchItemsLoaded) store.fetchResearchItems()
})
</script>

<template>
  <div class="p-4">
    <h1>{{ t('home.title') }}</h1>
    <p>{{ t('home.content') }}</p>

    <h2>{{ t('home.my-records') }}</h2>

    <div v-if="!researchItemsLoaded">Loading...</div>

    <div v-else-if="researchItems.length === 0">
      <p>{{ t('home.empty') }}</p>
    </div>

    <div v-else class="grid">
      <div
        v-for="item in researchItems"
        :key="item.id"
        class="col-12 md:col-6"
      >
        <research-item-summary
          :item="item"
          :collection="collections.find(c => c.id === item.collectionId)"
        />
      </div>
    </div>
  </div>
</template>
```

### research/presentation/components/research-item-summary.vue
```vue
<script setup>
import { useI18n } from 'vue-i18n'

const { t } = useI18n()

const props = defineProps({
  item: { type: Object, required: true },
  collection: { type: Object, default: null }
})
</script>

<template>
  <pv-card aria-label="Research Item Summary">
    <!-- HEADER: Record Title -->
    <template #header>
      <div class="p-3 font-bold">{{ item.recordTitle }}</div>
    </template>

    <!-- CONTENT: Scientific Area, Collection Name, Registered Date -->
    <template #content>
      <p><strong>{{ t('research-item-summary.scientific-area') }}:</strong> {{ item.scientificArea }}</p>
      <p><strong>{{ t('research-item-summary.collection') }}:</strong> {{ collection?.name ?? '—' }}</p>
      <p><strong>{{ t('research-item-summary.registered-at') }}:</strong> {{ item.registeredAt }}</p>
    </template>

    <!-- FOOTER: Publication Year and Journal Title -->
    <template #footer>
      <span>{{ item.publicationYear }} · {{ item.journalTitle }}</span>
    </template>
  </pv-card>
</template>
```

### research/presentation/views/new-research-item.vue
```vue
<script setup>
import { ref, watch } from 'vue'
import { useI18n } from 'vue-i18n'
import { useRouter } from 'vue-router'
import useResearchStore from '../../application/research.store.js'
import useScientificCatalogStore from '../../../scientific-catalog/application/scientific-catalog.store.js'
import { ResearchItem } from '../../domain/model/research-item.entity.js'

const { t } = useI18n()
const router = useRouter()
const researchStore = useResearchStore()
const catalogStore = useScientificCatalogStore()

const { SCIENTIFIC_AREAS, records, loading } = catalogStore   // plain reactive from store
const form = ref({
  scientificArea: null,
  selectedRecord: null
})
const errorMsg = ref('')

// When scientificArea changes → fetch records
watch(() => form.value.scientificArea, (newArea) => {
  if (newArea) {
    form.value.selectedRecord = null
    catalogStore.fetchRecordsByArea(newArea)
  }
})

// Ensure collections are loaded
if (!researchStore.collectionsLoaded) researchStore.fetchCollections()
if (!researchStore.researchItemsLoaded) researchStore.fetchResearchItems()

const create = () => {
  errorMsg.value = ''
  const area   = form.value.scientificArea
  const record = form.value.selectedRecord
  if (!area || !record) return

  const collection = researchStore.getCollectionByArea(area)
  if (!collection) { errorMsg.value = 'No collection found for this area.'; return }

  if (researchStore.isDuplicateRecord(collection.id, record.id)) {
    errorMsg.value = t('new-research-item.duplicate-error')
    return
  }

  const newItem = new ResearchItem({
    collectionId:    collection.id,
    scientificArea:  area,
    recordId:        record.id,
    recordTitle:     record.title,
    journalTitle:    record.journalTitle,
    publicationYear: record.publicationYear,
    registeredAt:    new Date().toISOString()
  })

  researchStore.addResearchItem(newItem)
  navigateHome()
}

const navigateHome = () => router.push({ name: 'home' })
</script>

<template>
  <div class="p-4">
    <h1>{{ t('new-research-item.title') }}</h1>
    <h2>{{ t('new-research-item.subtitle') }}</h2>

    <form @submit.prevent="create">
      <!-- Scientific Area -->
      <div class="field mb-3">
        <label for="area">{{ t('new-research-item.scientific-area') }}</label>
        <pv-select
          id="area"
          v-model="form.scientificArea"
          :options="SCIENTIFIC_AREAS"
          class="w-full"
          aria-label="Select scientific area"
        />
      </div>

      <!-- Research Record (from Europe PMC) -->
      <div class="field mb-3" v-if="form.scientificArea">
        <label for="record">{{ t('new-research-item.record') }}</label>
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

      <!-- Error message -->
      <p v-if="errorMsg" class="text-red-500">{{ errorMsg }}</p>

      <pv-button type="submit" :label="t('new-research-item.create')" icon="pi pi-check" class="mr-2"/>
      <pv-button :label="t('new-research-item.cancel')" severity="secondary" @click="navigateHome"/>
    </form>
  </div>
</template>
```

### shared/presentation/views/page-not-found.vue (identical to learning-center)
```vue
<script setup>
import { useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'

const router = useRouter()
const unavailableRoute = router.currentRoute.value.fullPath
const { t } = useI18n()
</script>

<template>
  <div class="m-4">
    <h1>{{ t('page-not-found.title') }}</h1>
    <p>{{ t('page-not-found.content', { 'unavailable-route': unavailableRoute }) }}</p>
    <router-link to="/home">{{ t('page-not-found.go-home') }}</router-link>
  </div>
</template>
```

---

## 🗄️ DATA FLOW SUMMARY

```
json-server (port 3000)
  └── /research-collections  →  ResearchApi → ResearchCollectionAssembler → ResearchCollection[] → researchStore.collections
  └── /research-items        →  ResearchApi → ResearchItemAssembler       → ResearchItem[]       → researchStore.researchItems

Europe PMC API
  └── /search?query={area}   →  ScientificCatalogApi → ResearchRecordAssembler → ResearchRecord[] → catalogStore.records
```

**API field mapping (Europe PMC → Domain):**
| API field      | Domain field      |
|----------------|-------------------|
| `id`           | `recordId`        |
| `title`        | `recordTitle`     |
| `journalTitle` | `journalTitle`    |
| `pubYear`      | `publicationYear` |

---

## ✅ BUSINESS RULES CHECKLIST

- [ ] `collectionId` is found by matching `collection.scientificArea === selectedArea`
- [ ] Only ONE collection per scientific area exists
- [ ] **Cannot create** a ResearchItem if `recordId` already exists in same collection → show error
- [ ] `registeredAt` = `new Date().toISOString()` — auto, never shown in form
- [ ] `id` is auto-generated by json-server (don't send it in POST)
- [ ] Scientific areas: `physics`, `biochemistry`, `genomics`, `medicine`, `neuroscience`, `immunology`

---

## 🗺️ ROUTES SUMMARY

| Route                    | View                    | Notes                    |
|--------------------------|-------------------------|--------------------------|
| `/`                      | —                       | redirects to `/home`     |
| `/home`                  | home.vue                | shows MyScientificRecords |
| `/research/items/new`    | new-research-item.vue   | child of /research        |
| `/:pathMatch(.*)*`       | page-not-found.vue      | shows the bad route path |

---

## 🧹 BEFORE SUBMITTING

```bash
# Remove node_modules
rm -rf node_modules

# Rename zip
zip -r ea11881u<YOUR_CODE>.zip ea11881u<YOUR_CODE>/
```

---

## 🔑 QUICK REMINDER — PATTERNS FROM LEARNING-CENTER

| Learning Center               | CERN Exam Equivalent              |
|-------------------------------|-----------------------------------|
| `Category` entity             | `ResearchCollection` entity       |
| `Tutorial` entity             | `ResearchItem` entity             |
| `PublishingApi`               | `ResearchApi` + `ScientificCatalogApi` |
| `TutorialAssembler`           | `ResearchItemAssembler`           |
| `usePublishingStore`          | `useResearchStore` + `useScientificCatalogStore` |
| `tutorial-list.vue` (view)    | `home.vue` (shows research items) |
| `tutorial-form.vue` (view)    | `new-research-item.vue` (view)    |
| `VITE_TUTORIALS_ENDPOINT_PATH`| `VITE_RESEARCH_ITEMS_ENDPOINT_PATH`|
| `category-list.vue`           | *(no CRUD list needed, just display in home)* |
