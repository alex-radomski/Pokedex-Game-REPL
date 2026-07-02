import { createInterface} from "readline";
import { getCommands } from "./commands.js";
import { PokeAPI } from "./pokeapi.js";
import { State } from "./schemas.js";



export function initState(): State {
    const rl = createInterface({
        input: process.stdin,
        output: process.stdout,
        prompt: "Pokedex > ",
        });
    const commands = getCommands();
    const pk = new PokeAPI();
    const pokedex = {};
    let nextLocationsURL = null;
    let prevLocationsURL = null;
    
    return {rl, commands, pk, nextLocationsURL, prevLocationsURL, pokedex};    
}