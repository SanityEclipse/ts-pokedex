import { State } from "./state.js"

export async function commandCatch(state: State, name: string) {
    const response = await state.pokeAPI.fetchPokemon(name)

    const randomNum = Math.floor(Math.random() * response.base_experience)

    let outcome;
    
    if(randomNum <= 10) {
        outcome = `${response.name} was caught!`
        state.pokedex.set(response.name, response)
    } else {
        outcome = `${response.name} escaped!`
    }

    let readableResponse = `Throwing a Pokeball at ${response.name}...\n${outcome}\n`; 

    console.log(readableResponse)
}
