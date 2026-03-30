import { CLICommand } from "./state.js";
import { State } from "./state.js";

function createRegistryStrings(registry: Record<string, CLICommand>)  {
    let list = ``

    for (const key in registry) {
        list += `${registry[key].name}: ${registry[key].description}\n`
    }

    return list;
}

export async function commandHelp(state: State) {
    const { commands } = state
    console.log(`Welcome to the Pokedex!\nUsage:\n\n${createRegistryStrings(commands)}`);
};