export type CacheEntry<T> = {
    createdAt: number;
    val: T
}

let PokeTimeout: NodeJS.Timeout

export class Cache {

    #cache = new Map<string, CacheEntry<any>>();
    #interval: number;
    #reapIntervalId: typeof PokeTimeout | undefined = undefined;

    constructor(interval: number) {
        this.#interval = interval
        this.#startReapLoop()
    }

    add<T>(key: string, val: T): void {
        const cacheEntry = { createdAt: Date.now(), val}
        this.#cache.set(key, cacheEntry)
    }

    get<T>(key: string): T | undefined {
        const entry = this.#cache.get(key)
        if(entry !== undefined) {
            return entry.val as T
        }
        return undefined
    }

    stopReapLoop() {
        clearInterval(this.#reapIntervalId)
        this.#reapIntervalId = undefined
    }

    #reap() {
        const deleteThreshold = Date.now() - this.#interval
        this.#cache.forEach((v, k) => {
            if(deleteThreshold >= v.createdAt ) {
                this.#cache.delete(k)
            }
        })
    }

    #startReapLoop() {
        this.#reapIntervalId = setInterval(() => this.#reap(), this.#interval)
    }
}