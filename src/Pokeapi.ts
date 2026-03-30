import { Cache } from './Cache.js'

type EncounterMethods = {}
export type Location = {
    encounter_method_rates: Array<EncounterMethods>;
    game_index: number;
    id: number;
    location: [{ encounter_method: unknown, version_details: Array<any> }];
    name: string;
    names: Array<any>;
    pokemon_encounters: Array<any>
}

export type Pokemon = {
    id: number;
    height: number;
    weight: number;
    name: string;
    base_experience: number
    stats: Array<{ base_stat: number, effort: number, stat: any }>
    types: Array<{ slot: number, type: { url: string, name: string }}>
}

export type ShallowLocations = {
    count: number,
    next: string,
    previous: string,
    results: Array<Record<string, string>>
}

export class PokeAPI {
    private static readonly baseURL = "https://pokeapi.co/api/v2"

    cache: Cache

    constructor(){
        this.cache = new Cache(120000)
    }

    async fetchLocations(pageURL?: string): Promise<ShallowLocations> {
        const route = `/location-area/`
        const url = pageURL ? pageURL: PokeAPI.baseURL + route
        const cachedResponse: ShallowLocations | undefined = this.cache.get<ShallowLocations>(url)

        if(cachedResponse) {
            console.log('matching key in cache found. Returning cached entry')

            return cachedResponse
        }

        const rawResponse = await fetch(url)
        const JSONResponse = await rawResponse.json()

        this.cache.add<ShallowLocations>(url, JSONResponse)
        
        return JSONResponse
    }

    async fetchLocation(locationsName: string): Promise<Location> {
        const route = `/location-area/${locationsName}`
        const url = PokeAPI.baseURL + route
        const cachedResponse: Location | undefined = this.cache.get<Location>(url)

        if(cachedResponse) {
            console.log('matching key in cache found. Returning cached entry')

            return cachedResponse
        }

        const rawResponse = await fetch(url)
        const JSONResponse = await rawResponse.json()

        this.cache.add<Location>(url, JSONResponse)
        
        return JSONResponse
    }

    async fetchPokemon(name: string): Promise<Pokemon> {
        const route = `/pokemon/${name}`
        const url = PokeAPI.baseURL + route
        const cachedResponse: Pokemon | undefined = this.cache.get<Pokemon>(url)

        if(cachedResponse) {
            console.log('matching key in cache found. Returning cached entry')

            return cachedResponse
        }

        const rawResponse = await fetch(url)
        const JSONResponse = await rawResponse.json()

        this.cache.add<Pokemon>(url, JSONResponse)
        
        return JSONResponse
    }
}