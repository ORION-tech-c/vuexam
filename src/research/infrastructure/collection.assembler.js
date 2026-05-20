// collection.assembler.js — Transforms raw API response data into Collection domain entities
// The Assembler pattern separates data-mapping logic from the entity and the store
// All methods are static — no need to instantiate this class, call it as CollectionAssembler.method()

import {Collection} from "../domain/model/collection.entity.js";

export class CollectionAssembler {

    // Converts a single raw resource object (from json-server) into a Collection entity
    // Spread syntax: {...resource} copies all properties of resource into the Collection constructor
    static toEntityFromResource(resource) {
        return new Collection({...resource})
    }

    // Converts a full axios response into an array of Collection entities
    // Guards against failed requests (non-200 status) and non-array data
    static toEntitiesFromResponse(response) {
        if (response.status !== 200) {
            return []; // return empty array instead of crashing on error responses
        }
        // Array.isArray check: response.data should be an array from json-server, but we verify defensively
        const resources = Array.isArray(response.data) ? response.data : []
        // .map() transforms each raw object in the array into a Collection entity
        return resources.map(resource => this.toEntityFromResource(resource));
    }
}
