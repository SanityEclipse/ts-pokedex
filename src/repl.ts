import { initState } from "./state.js"

export function cleanInput(input: string): Array<string> {
    return input.trim().toLowerCase().split(' ').filter(i => i.length > 0)
}

const state = initState()

const { rl, commands } = state;

rl.prompt()

rl.on('line', async (line) => {
    const cleanedInput = cleanInput(line)

    if(!line) {
        rl.prompt()
    }

    if(commands[cleanedInput[0]]) {
        const commandName = cleanedInput[0];
        const args = cleanedInput.slice(1);

        try {
            await commands[commandName].callback(state, ...args)
        } catch (e) {
            console.log(e)
        }
    } else {
        console.log('Unknown command')
    }

    rl.prompt()
})

export function startREPL() {
    return rl
}