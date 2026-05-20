// research-api.js — Infrastructure class that handles all HTTP calls for the research bounded context
// Extends BaseApi to inherit the pre-configured axios instance
// Uses BaseEndpoint to avoid repeating CRUD logic for each endpoint

import {BaseApi} from "../../shared/infrastructure/base-api.js";
import {BaseEndpoint} from "../../shared/infrastructure/base-endpoint.js";

// Read endpoint paths from .env.development
const collectionsEndpointPath = import.meta.env.VITE_RESEARCH_COLLECTIONS_ENDPOINT_PATH; // '/research-collections'
const itemsEndpointPath       = import.meta.env.VITE_RESEARCH_ITEMS_ENDPOINT_PATH;       // '/research-items'

export class ResearchApi extends BaseApi {
    // Private fields for each endpoint — # means they can't be accessed from outside this class
    #collectionsEndpoint;
    #itemsEndpoint;

    constructor() {
        super(); // calls BaseApi constructor — sets up the axios #http instance
        // Create one BaseEndpoint per resource, passing 'this' so it can access this.http (from BaseApi)
        this.#collectionsEndpoint = new BaseEndpoint(this, collectionsEndpointPath);
        this.#itemsEndpoint       = new BaseEndpoint(this, itemsEndpointPath);
    }

    // GET /research-collections — returns all collections
    getCollections() {
        return this.#collectionsEndpoint.getAll();
    }

    // GET /research-items — returns all items
    getItems() {
        return this.#itemsEndpoint.getAll();
    }

    // POST /research-items — creates a new item, 'resource' is the item data object
    createItem(resource) {
        return this.#itemsEndpoint.create(resource);
    }

    // PUT /research-items/:id — updates an existing item (sends full object)
    updateItem(resource) {
        return this.#itemsEndpoint.update(resource.id, resource);
    }

    // DELETE /research-items/:id — deletes an item by id
    deleteItem(id) {
        return this.#itemsEndpoint.delete(id);
    }
}
