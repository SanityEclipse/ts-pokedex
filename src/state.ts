import { createInterface, Interface } from "node:readline"
import { stdin, stdout } from "node:process"
import { commandCatch } from "./command_catch.js"
import { commandExit } from "./command_exit.js"
import { commandExplore } from "./command_explore.js"
import { commandHelp } from "./command_help.js"
import { commandInspect } from "./command_inspect.js"
import { commandMap } from "./command_map.js"
import { commandMapB } from "./command_mapb.js"
import { PokeAPI, Pokemon } from "./Pokeapi.js"
import { commandPokedex } from "./command_pokedex.js"

export type CLICommand = {
    name: string;
    description: string;
    callback: (state: State, ...args: string[]) => Promise<void>
}

export type State = { 
    rl: Interface, 
    commands: Record<string, CLICommand>, 
    pokeAPI: PokeAPI,
    pokedex: Map<string, Pokemon>,
    prevLocationsURL?: string, 
    nextLocationsURL?: string,
}

export function getCommands(): Record<string, CLICommand> {
    return {
        catch: {
            name: "catch",
            description: "attempt to catch a Pokemon and add it to the Pokedex",
            callback: commandCatch,
        },
        explore: {
            name: "explore",
            description: "retrieve pokemon based on provided map location",
            callback: commandExplore,
        },
        exit: {
            name: "exit",
            description: "Exits the pokedex",
            callback: commandExit,
        },
        help: {
            name: "help",
            description: "displays a help message",
            callback: commandHelp,
        },
        inspect: {
            name: "inspect",
            description: "inspect a pokemon that you have caught",
            callback: commandInspect,
        },
        map: {
            name: "map",
            description: "page forward through maps",
            callback: commandMap,
        },
        mapb: {
            name: "mapb",
            description: "page backward through maps",
            callback: commandMapB,
        },
        pokedex: {
            name: "pokedex",
            description: "list all caught pokemon",
            callback: commandPokedex
        }
    }
}

export function initState(): State {
    const rl = createInterface({
        input: stdin,
        output: stdout,
    });

    const commands = getCommands()

    const pokeAPI = new PokeAPI()

    const pokedex = new Map<string, Pokemon>()

    let prevLocationsURL;

    let nextLocationsURL;

    return { rl, commands, pokeAPI, pokedex, prevLocationsURL, nextLocationsURL }
}