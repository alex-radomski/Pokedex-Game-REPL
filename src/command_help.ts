import { State } from "./schemas.js";




export async function commandHelp(state: State) {
    console.log("Welcome to the Pokedex!\nUsage:\n");

    for (const [k, v] of Object.entries(state.commands)) {
        console.log(`${v.name}: ${v.description}`);
    }
    return;
}