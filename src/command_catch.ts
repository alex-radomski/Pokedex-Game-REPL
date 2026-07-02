import { Pokemon, State } from "./schemas.js";



export async function catchPokemon(state: State, pokemonName:string) {
    const pokemon: Pokemon = await state.pk.fetchPokemon(pokemonName);
    console.log(`Throwing a Pokeball at ${pokemon.name}...`);
    if (!isCaught(pokemon.base_experience)) {
        console.log(`${pokemon.name} escaped!`);
        return;
    }
    console.log(`${pokemon.name} was caught!`);
    state.pokedex[pokemon.name] = pokemon;
}

function isCaught(n: number) {
    return Math.random() < chanceHill(n);
}

function chanceHill(n: number, midpoint: number = 200, curve: number = 2) {
    return 1 / (1 + Math.pow(n / midpoint, curve));
}