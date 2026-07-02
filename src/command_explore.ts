import { State } from "./schemas.js";



export async function exploreMap(state: State, locationName: string) {
    const locationData = await state.pk.fetchLocation(locationName);
    console.log(`Exploring ${locationData.name}...\nFound Pokemon:`);
    for (const pokemon of locationData.pokemon_encounters) {
        console.log(` - ${pokemon.pokemon.name}`);
    }
}