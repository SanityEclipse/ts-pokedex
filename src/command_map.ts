import { State } from "./state.js"

export async function commandMap(state: State):Promise<void> {
    const response = await state.pokeAPI.fetchLocations(state.nextLocationsURL)
    
    let readableResponse = ""; 

    for(const r of response.results) {
        readableResponse += `${r.name}\n`
    }

    console.log(readableResponse)

    state.prevLocationsURL = response.previous
    state.nextLocationsURL = response.next
}