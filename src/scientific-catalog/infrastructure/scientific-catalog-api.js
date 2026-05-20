// scientific-catalog-api.js — Infrastructure gateway for the Europe PMC external REST API
// This class does NOT extend BaseApi because it uses a different base URL and has no auth headers
// Europe PMC is a public API — no token required, results are returned as JSON

import axios from "axios";

// Base URL read from .env.development: https://www.ebi.ac.uk/europepmc/webservices/rest
const europePmcUrl = import.meta.env.VITE_EUROPE_PMC_API_URL

export class ScientificCatalogApi {

    // Searches publications by scientific area keyword
    // Returns an axios Promise — caller uses .then() to handle the response
    // axios.get(url, { params }) adds query parameters to the URL:
    //   → GET https://...ebi.ac.uk/.../search?query=physics&format=json
    searchByArea(scientificArea) {
        return axios.get(`${europePmcUrl}/search`, {
            params: { query: scientificArea, format: "json" }
        })
    }
}
