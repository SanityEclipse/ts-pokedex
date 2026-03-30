import { State } from "./state.js";

export async function commandPokedex(state: State) {
    let pokemonList = "Your Pokedex:\n"
    state.pokedex.forEach(p => pokemonList += `- ${p.name}\n`)
    console.log(pokemonList)
}