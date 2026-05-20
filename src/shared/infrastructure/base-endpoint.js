// base-endpoint.js — generic class that provides standard CRUD operations for any API endpoint
// Each instance represents one endpoint path (e.g. '/research-items') and wraps the 5 HTTP methods

export class BaseEndpoint {

    // baseApi: an instance of BaseApi (provides the configured axios http client)
    // endpointPath: the URL path for this endpoint (e.g. '/research-collections')
    constructor(baseApi, endpointPath) {
        this.http = baseApi.http;               // axios instance from BaseApi
        this.endpointPath = endpointPath;       // stored so all methods can use it
    }

    // GET /endpointPath — fetches all resources
    getAll() {
        return this.http.get(this.endpointPath);
    }

    // GET /endpointPath/:id — fetches a single resource by id
    // Template literal syntax: `${variable}` embeds the variable value into the string
    getById(id) {
        return this.http.get(`${this.endpointPath}/${id}`);
    }

    // POST /endpointPath — creates a new resource, sends 'resource' as the request body (JSON)
    create(resource) {
        return this.http.post(this.endpointPath, resource);
    }

    // PUT /endpointPath/:id — replaces a resource entirely
    update(id, resource) {
        return this.http.put(`${this.endpointPath}/${id}`, resource);
    }

    // DELETE /endpointPath/:id — deletes a resource by id
    delete(id) {
        return this.http.delete(`${this.endpointPath}/${id}`);
    }
}
