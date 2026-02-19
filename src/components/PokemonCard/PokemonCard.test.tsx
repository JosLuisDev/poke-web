import { render, screen, fireEvent } from '@testing-library/react'
import { PokemonCard } from './PokemonCard'
import { describe, it, expect, vi } from 'vitest'
import type { Pokemon } from '../../types/pokemon'

const mockPokemon: Pokemon = {
    id: 25,
    name: 'pikachu',
    base_experience: 112,
    height: 4,
    is_default: true,
    order: 35,
    weight: 60,
    abilities: [],
    forms: [],
    game_indices: [],
    held_items: [],
    location_area_encounters: '',
    moves: [],
    past_types: [],
    species: { name: 'pikachu', url: '' },
    sprites: {
        front_default: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/25.png',
        back_default: '',
        back_female: null,
        back_shiny: '',
        back_shiny_female: null,
        front_female: null,
        front_shiny: '',
        front_shiny_female: null,
        other: {} as any,
        versions: {} as any,
    },
    stats: [],
    types: [
        { slot: 1, type: { name: 'electric', url: '' } }
    ],
}

describe('PokemonCard', () => {
    it('renders pokemon name and ID correctly', () => {
        render(<PokemonCard pokemon={mockPokemon} onOpen={() => { }} />)
        expect(screen.getByText('pikachu')).toBeInTheDocument()
        expect(screen.getByText('#025')).toBeInTheDocument()
    })

    it('renders type badges', () => {
        render(<PokemonCard pokemon={mockPokemon} onOpen={() => { }} />)
        expect(screen.getByText('electric')).toBeInTheDocument()
    })

    it('calls onOpen when clicked', () => {
        const handleOpen = vi.fn()
        render(<PokemonCard pokemon={mockPokemon} onOpen={handleOpen} />)

        fireEvent.click(screen.getByRole('button'))
        expect(handleOpen).toHaveBeenCalledWith(mockPokemon)
    })

    it('calls onOpen when Enter key is pressed', () => {
        const handleOpen = vi.fn()
        render(<PokemonCard pokemon={mockPokemon} onOpen={handleOpen} />)

        const card = screen.getByRole('button')
        card.focus()
        fireEvent.keyDown(card, { key: 'Enter', code: 'Enter' })
        expect(handleOpen).toHaveBeenCalledWith(mockPokemon)
    })
})
