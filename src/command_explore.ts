import { State } from "./state.js"

export async function commandExplore(state: State, location: string):Promise<void> {
    const response = await state.pokeAPI.fetchLocation(location)

    let readableResponse = `Exploring ${location}...\nFound Pokemon:\n`; 


    for(const r of response.pokemon_encounters) {
        readableResponse += `- ${r.pokemon.name}\n`
    }

    console.log(readableResponse)
}