// base-api.js — shared base class for all API clients in the app
// Any class that needs to make HTTP requests extends this class to get a pre-configured axios instance

import axios from "axios";

// Read the backend base URL from the .env.development file
// import.meta.env gives access to Vite environment variables (must start with VITE_)
const platformApi = import.meta.env.VITE_PLATFORM_API_URL;

export class BaseApi {

    // #http is a private field (the # prefix means it can only be accessed inside this class)
    // This prevents other code from accidentally modifying the axios instance
    #http;

    constructor() {
        // axios.create() creates a custom axios instance with default config
        // All requests made through this instance will automatically use these settings
        this.#http = axios.create({
            baseURL: platformApi,   // prepended to every request URL (e.g. baseURL + '/research-items')
            headers: {
                'Content-Type': 'application/json',        // tells the server we're sending JSON
                'Access-Control-Allow-Origin': '*'         // allows requests from any origin (CORS)
            },
        });
    }

    // Public getter — exposes the private #http so subclasses (like ResearchApi) can use it
    // Syntax: 'get http()' defines a getter property, accessed as 'this.http' not 'this.http()'
    get http() {
        return this.#http;
    }
}
