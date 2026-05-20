// collection.entity.js — Domain entity representing a Research Collection
// A "collection" groups research items under a scientific area (e.g. "physics")
// Entities live in the 'domain' layer — they are plain data objects with no API or UI logic

export class Collection {
    // Destructuring with defaults in the constructor:
    // { id = null, name = '', scientificArea = '' } means:
    //   → the constructor expects ONE object argument
    //   → each property has a default value if not provided
    //   → allows calling: new Collection({}) or new Collection({ name: 'Physics Collection' })
    constructor({ id = null, name = '', scientificArea = ''}) {
        this.id = id;                         // unique identifier (assigned by json-server on creation)
        this.name = name;                     // display name of the collection
        this.scientificArea = scientificArea; // matches the area used to look up records in Europe PMC
    }
}
