import { State } from "./schemas.js";


export async function commandPokedex(state: State) {
    if (Object.keys(state.pokedex).length === 0) {
        console.log("The pokedex is empty!");
        return;
    }
    console.log("Your pokemon:");
    for (let key in state.pokedex) {
        console.log(` - ${state.pokedex[key].name}`)
    }
}