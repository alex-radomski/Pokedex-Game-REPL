import { State } from "./schemas.js";



export function startREPL(state: State) {
    state.rl.prompt();
    state.rl.on("line", async (line) => {
        const cleanLine = cleanInput(line);
        if (cleanLine.length === 0) {
            state.rl.prompt();
            return;
        }
        const commandName = cleanLine[0];
        const cmd = state.commands[commandName];
        if (!cmd) {
            console.log(`Unknown command :"${cleanLine[0]}". Type "help" for a list of commands.`);
            state.rl.prompt();
            return;
        }
        try {
            if (cmd.name == "explore" || cmd.name == "catch" || cmd.name == "inspect") {
                await cmd.callback(state, cleanLine[1])
            } else {
                await cmd.callback(state);
            }
            
        } catch (e) {
            console.log(e);
        }
        state.rl.prompt();
    })
    
}




// The purpose of this function will be to split the user's input into "words" based on whitespace.
// It should also lowercase the input and trim any leading or trailing whitespace.
export function cleanInput(input: string): string[] {
    return input.toLowerCase().trim().match(/\S+/g) ?? [];
}