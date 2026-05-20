// scientific-catalog.store.js — Pinia store for the scientific catalog bounded context
// Manages the list of research records fetched from the Europe PMC external API
// Used by the new-research-item view to let the user search and select a publication

import {defineStore} from "pinia";
import {ref} from "vue";
import {ScientificCatalogApi} from "../infrastructure/scientific-catalog-api.js";
import {RecordAssembler} from "../infrastructure/record.assembler.js";

// Singleton API instance shared across all usages of this store
const catalogApi = new ScientificCatalogApi();

const useScientificCatalogStore = defineStore('scientificCatalog', () => {

    const records = ref([]);       // array of ResearchRecord entities returned by the last search
    const loading = ref(false);    // true while the API request is in progress (shows spinner in UI)
    const errors  = ref([]);       // stores any caught errors from failed API calls

    // The fixed list of valid scientific areas — used to populate the area selector dropdown
    const SCIENTIFIC_AREAS = ['physics', 'biochemistry', 'genomics', 'medicine', 'neuroscience', 'immunology']

    // Fetches publications from Europe PMC matching the given scientific area
    // Clears previous results before each new search so the list doesn't mix areas
    function fetchRecordsByArea(scientificArea) {
        loading.value = true;
        records.value = [] // clear previous results immediately
        catalogApi.searchByArea(scientificArea)
            .then(res => {
                // res is the axios response — passed to assembler to extract the result array
                records.value = RecordAssembler.toEntitiesFromResponse(res)
            })
            .catch(err => { errors.value.push(err) })
            .finally(() => { loading.value = false }) // always runs — resets loading flag whether success or error
    }

    return {
        records,
        loading,
        errors,
        SCIENTIFIC_AREAS,
        fetchRecordsByArea
    }
});

export default useScientificCatalogStore;
