import { State } from "./state.js";

export async function commandInspect (state: State, name: string) {
    const pokemon = state.pokedex.get(name)
    if(pokemon) {
        let pokemonStats = "";
        let pokemonTypes = "";

        const {height, name, types, stats, weight} = pokemon

        stats.forEach(s => pokemonStats += `- ${s.stat.name}: ${s.base_stat}\n`)
        types.forEach(t => pokemonTypes += `- ${t.type.name}\n`)

        console.log(`Name: ${name}\nHeight: ${height}\nWeight: ${weight}\nStats: \n${pokemonStats}Types: \n${pokemonTypes}`)
    } else {
        console.log('you have not caught that pokemon')
    }
}