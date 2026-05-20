// record.assembler.js — Maps Europe PMC API response data into ResearchRecord domain entities
// The Europe PMC API has different field names than our domain model — this class handles the translation

import {ResearchRecord} from "../domain/model/record.entity.js";

export class RecordAssembler {

    // Converts a single result object from Europe PMC into a ResearchRecord entity
    // Note the field name mismatch: API uses 'pubYear', domain uses 'publicationYear'
    static toEntityFromResource(resource) {
        return new ResearchRecord({
            id:              resource.id,
            title:           resource.title,
            authorString:    resource.authorString, // Europe PMC field name matches domain
            journalTitle:    resource.journalTitle,
            publicationYear: resource.pubYear       // API sends 'pubYear' → mapped to 'publicationYear'
        })
    }

    // Converts the full axios response into an array of ResearchRecord entities
    // Europe PMC wraps results in: response.data.resultList.result (array of publication objects)
    // Optional chaining (?.) safely accesses nested properties — returns undefined instead of crashing
    //   if resultList or result don't exist
    // Nullish coalescing (?? []) falls back to an empty array if the path returns null/undefined
    static toEntitiesFromResponse(response) {
        if (response.status !== 200) {
            return [];
        }
        const results = response.data?.resultList?.result ?? []
        return results.map(resource => this.toEntityFromResource(resource));
    }
}
