// item.assembler.js — Transforms raw API response data into Item domain entities
// Same pattern as CollectionAssembler but for research items

import {Item} from "../domain/model/item.entity.js";

export class ItemAssembler {

    // Converts a single raw resource (plain object from json-server) into an Item entity
    // {...resource} spreads all fields from the raw object as named arguments to the Item constructor
    static toEntityFromResource(resource) {
        return new Item({...resource})
    }

    // Converts a full axios response into an array of Item entities
    static toEntitiesFromResponse(response) {
        if (response.status !== 200) {
            return [];
        }
        const resources = Array.isArray(response.data) ? response.data : []
        return resources.map(resource => this.toEntityFromResource(resource));
    }
}
