import { catchPokemon } from "./command_catch.js";
import { commandExit } from "./command_exit.js";
import { exploreMap } from "./command_explore.js";
import { commandHelp } from "./command_help.js";
import { inspectPokemon } from "./command_inspect.js";
import { commandMap } from "./command_map.js";
import { commandMapb } from "./command_mapb.js";
import { commandPokedex } from "./command_pokedex.js";
import { CLICommand } from "./schemas.js";






export function getCommands(): Record<string, CLICommand> {
    return {
        exit: {
            name: "exit",
            description: "Exits the pokedex",
            callback: commandExit,
        },
        help: {
            name: "help",
            description: "Provides usage for each command",
            callback: commandHelp,
        },
        map: {
            name: "map",
            description: "Displays the names of the next 20 location areas",
            callback: commandMap,
        },
        mapb: {
            name: "mapb",
            description: "Displays the names of the last 20 location areas",
            callback: commandMapb,
        },
        explore: {
            name: "explore",
            description: "Explore the location area",
            callback: exploreMap,
        },
        catch: {
            name: "catch",
            description: "Throw a ball at the pokemon",
            callback: catchPokemon,
        },
        inspect: {
            name: "inspect",
            description: "Displays basic info about the pokemon",
            callback: inspectPokemon,
        },
        pokedex: {
            name: "pokedex",
            description: "Displays all caught pokemon",
            callback: commandPokedex,
        }
    }
}

