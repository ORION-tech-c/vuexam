// research.store.js — Pinia store for the research bounded context
// Manages the shared state of collections and items, and exposes actions to fetch/add/update/delete them
// Any component can use this store — state is shared and reactive across the whole app

import {defineStore} from "pinia";
import {computed, ref} from "vue";
import {ResearchApi} from "../infrastructure/research-api.js";
import {CollectionAssembler} from "../infrastructure/collection.assembler.js";
import {ItemAssembler} from "../infrastructure/item.assembler.js";

// Instantiated once outside the store — shared across all store usages (singleton pattern)
const researchApi = new ResearchApi();

// defineStore('research', setupFn) — 'research' is the unique store ID used by Pinia internally
// Setup function style (Composition API): uses ref() and computed() just like <script setup>
const useResearchStore = defineStore('research', () => {

    // ref([]) creates a reactive array — any component using this will update when it changes
    const collections = ref([]);
    const items       = ref([]);
    const errors      = ref([]);

    // Boolean flags to avoid fetching the same data multiple times on navigation
    const collectionsLoaded = ref(false);
    const itemsLoaded       = ref(false);

    // computed() derives a value from reactive state — automatically re-runs when items changes
    const itemsCount = computed(() => items.value.length)

    // Fetches all collections from json-server and maps them to domain entities
    // .then() handles success, .catch() handles network/server errors
    function fetchCollections() {
        researchApi.getCollections()
            .then(response => {
                collections.value = CollectionAssembler.toEntitiesFromResponse(response);
                collectionsLoaded.value = true;
            }).catch(error => {
                errors.value.push(error);
            });
    }

    // Fetches all research items from json-server
    function fetchItems() {
        researchApi.getItems()
            .then(response => {
                items.value = ItemAssembler.toEntitiesFromResponse(response);
                itemsLoaded.value = true;
            }).catch(error => {
                errors.value.push(error);
            });
    }

    // Finds the Collection whose scientificArea matches the given area string
    // .find() returns the first match or undefined if none found
    function getCollectionByArea(scientificArea) {
        return collections.value.find(c => c.scientificArea === scientificArea);
    }

    // Checks if a record already exists in a collection to prevent duplicates
    // .some() returns true if at least one item satisfies the condition
    function isDuplicateRecord(collectionId, recordId) {
        return items.value.some(
            item => item.collectionId === collectionId && item.recordId === recordId
        )
    }

    // POSTs a new item to json-server, then adds the returned entity (with its new id) to local state
    function addItem(item) {
        researchApi.createItem(item)
            .then(response => {
                const newItem = ItemAssembler.toEntityFromResource(response.data);
                items.value.push(newItem); // adds to reactive array → UI updates automatically
            }).catch(error => {
                errors.value.push(error);
            });
    }

    // PUTs an updated item to json-server, then replaces it in the local array by index
    function updateItem(item) {
        researchApi.updateItem(item).then(response => {
            const updatedItem = ItemAssembler.toEntityFromResource(response.data);
            // findIndex() returns the position of the item in the array, or -1 if not found
            const index = items.value.findIndex(t => t["id"] === updatedItem.id);
            if (index !== -1) items.value[index] = updatedItem; // replace in place
        }).catch(error => {
            errors.value.push(error);
        });
    }

    // DELETEs an item from json-server, then removes it from the local array
    function deleteItem(item) {
        researchApi.deleteItem(item.id).then(() => {
            const index = items.value.findIndex(t => t["id"] === item.id);
            // splice(index, 1) removes 1 element at the given index
            if (index !== -1) items.value.splice(index, 1);
        }).catch(error => {
            errors.value.push(error);
        });
    }

    // Everything returned here becomes accessible when calling useResearchStore() in a component
    return {
        collections, items, errors,
        collectionsLoaded, itemsLoaded, itemsCount,
        fetchCollections, fetchItems,
        getCollectionByArea, isDuplicateRecord,
        addItem, updateItem, deleteItem,
    }
});

export default useResearchStore;
