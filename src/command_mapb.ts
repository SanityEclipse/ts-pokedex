import { State } from "./state.js"

export async function commandMapB(state: State):Promise<void> {
    if (!state.prevLocationsURL){
        console.log("you're on the first page")
    } else {
        const response = await state.pokeAPI.fetchLocations(state.prevLocationsURL)

        let readableResponse = ""; 

        for(const r of response.results) {
            readableResponse += `${r.name}\n`
        }

        state.prevLocationsURL = response.previous
        state.nextLocationsURL = response.next
    }
}