// record.entity.js — Domain entity representing a scientific publication from Europe PMC
// This is READ-ONLY data fetched from the external API — it is never saved to json-server directly
// The user selects one of these records when creating a Research Item

export class ResearchRecord {
    // Constructor uses object destructuring with defaults
    // Note: the Europe PMC API field is 'pubYear', but we normalize it to 'publicationYear' in the assembler
    // This entity only contains the domain-friendly field names
    constructor({id='', title='', authorString='', journalTitle='', publicationYear=''}) {
        this.id              = id;              // unique publication ID from Europe PMC
        this.title           = title;           // full title of the publication
        this.authorString    = authorString;    // comma-separated list of authors
        this.journalTitle    = journalTitle;    // journal or book where it was published
        this.publicationYear = publicationYear; // year of publication (mapped from API's 'pubYear')
    }
}
