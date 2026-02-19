import type { Pokemon, PokemonListResponse } from '../types/pokemon'

// Fixes AP-01: no more Promise constructor anti-pattern
// Fixes AP-02: proper error handling with response.ok check
// Fixes AP-08: URLs are passed as parameters (no hardcoded BASE_URL here)

export async function getAllPokemon(url: string): Promise<PokemonListResponse> {
    const response = await fetch(url)
    if (!response.ok) {
        throw new Error(
            `Failed to fetch Pokémon list: ${response.status} ${response.statusText}`
        )
    }
    return response.json() as Promise<PokemonListResponse>
}

export async function getPokemon(url: string): Promise<Pokemon> {
    const response = await fetch(url)
    if (!response.ok) {
        throw new Error(
            `Failed to fetch Pokémon detail: ${response.status} ${response.statusText}`
        )
    }
    return response.json() as Promise<Pokemon>
}
