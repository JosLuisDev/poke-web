// ─── Sprite ────────────────────────────────────────────────────────────────
export interface PokemonSprites {
    front_default: string | null
    front_shiny: string | null
}

// ─── Type slot ─────────────────────────────────────────────────────────────
export interface PokemonTypeSlot {
    slot: number
    type: {
        name: string
        url: string
    }
}

// ─── Ability slot ──────────────────────────────────────────────────────────
export interface PokemonAbilitySlot {
    is_hidden: boolean
    slot: number
    ability: {
        name: string
        url: string
    }
}

// ─── Full Pokémon Detail ───────────────────────────────────────────────────
export interface Pokemon {
    id: number
    name: string
    height: number
    weight: number
    base_experience: number
    sprites: PokemonSprites
    types: PokemonTypeSlot[]
    abilities: PokemonAbilitySlot[]
}

// ─── Paginated List ────────────────────────────────────────────────────────
export interface PokemonListItem {
    name: string
    url: string
}

export interface PokemonListResponse {
    count: number
    next: string | null
    previous: string | null
    results: PokemonListItem[]
}
