import { State } from "./schemas.js";



export async function inspectPokemon(state: State, pokemonName:string) {
    if (!(pokemonName in state.pokedex)) {
        console.log(`Cannot find ${pokemonName}`);
        return;
    }
    const pokemon = state.pokedex[pokemonName];
    console.log(`Name: ${pokemon.name}`);
    console.log(`Height: ${pokemon.height}`);
    console.log(`Weight: ${pokemon.weight}`);
    console.log(`Stats:`);
    for (let stat in pokemon.stats) {
        console.log(` -${pokemon.stats[stat].stat.name}: ${pokemon.stats[stat].base_stat}`)
    }
    console.log(`Types:`);
    for (let type in pokemon.types) {
        console.log(`  - ${pokemon.types[type].type.name}`);
    }

}