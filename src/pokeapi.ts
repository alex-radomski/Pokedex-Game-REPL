
import { Cache } from "./pokecache.js";
import { DetailedLocation, DetailedLocationSchema, Pokemon, PokemonSchema, ShallowLocations, ShallowLocationsSchema } from "./schemas.js";




export class PokeAPI {
    static readonly baseURL = "https://pokeapi.co/api/v2";
    cache: Cache;

    constructor() {
        this.cache = new Cache(11000);
    }

    async fetchLocations(pageURL: string | null): Promise<ShallowLocations> {
        if (!pageURL) {
            pageURL = `${PokeAPI.baseURL}/location-area/`;
        }
        const cached = this.cache.get<ShallowLocations>(pageURL);
        if (cached) {
            return cached;
        }

        const res = await fetch(pageURL);
        const data = await res.json();
        const parsedData = ShallowLocationsSchema.parse(data);
        this.cache.add(pageURL, parsedData);
        return parsedData;
    }
    
    async fetchLocation(nameOrID: string): Promise<DetailedLocation> {
        const fullURL = `${PokeAPI.baseURL}/location-area/${nameOrID}`;
        const cached = this.cache.get<DetailedLocation>(fullURL);
        if (cached) {
            return cached;
        }

        const res = await fetch(fullURL);
        const data = await res.json();
        const parsedData = DetailedLocationSchema.parse(data);

        this.cache.add(fullURL, parsedData);
        return parsedData;
    }

    async fetchPokemon(nameOrID: string): Promise<Pokemon> {
        const fullURL = `${PokeAPI.baseURL}/pokemon/${nameOrID}`;

        const cached = this.cache.get<Pokemon>(fullURL);
        if (cached) {
            return cached;
        }

        const res = await fetch(fullURL);
        const data = await res.json();
        const parsedData = PokemonSchema.parse(data);

        this.cache.add(fullURL, parsedData);
        return parsedData;
    }
}