import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import App from './App'
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { getAllPokemon, getPokemon } from './services/pokemon'

// Mock the service module
vi.mock('./services/pokemon', () => ({
    getAllPokemon: vi.fn(),
    getPokemon: vi.fn(),
}))

const mockPokemonList = {
    count: 20,
    next: 'next-url',
    previous: null,
    results: [
        { name: 'bulbasaur', url: 'https://pokeapi.co/api/v2/pokemon/1/' },
        { name: 'ivysaur', url: 'https://pokeapi.co/api/v2/pokemon/2/' },
    ],
}

const mockDetailBulbasaur = {
    id: 1,
    name: 'bulbasaur',
    types: [{ slot: 1, type: { name: 'grass', url: '' } }],
    sprites: { front_default: 'img-1' },
}

const mockDetailIvysaur = {
    id: 2,
    name: 'ivysaur',
    types: [{ slot: 1, type: { name: 'grass', url: '' } }],
    sprites: { front_default: 'img-2' },
}

describe('App Integration', () => {
    beforeEach(() => {
        vi.clearAllMocks()
        // Default mocks
        vi.mocked(getAllPokemon).mockResolvedValue(mockPokemonList)
        vi.mocked(getPokemon).mockImplementation((url) => {
            if (url.includes('/1/')) return Promise.resolve(mockDetailBulbasaur as any)
            if (url.includes('/2/')) return Promise.resolve(mockDetailIvysaur as any)
            return Promise.reject('Not found')
        })
    })

    it('renders navbar and initial loading state', async () => {
        render(<App />)
        expect(screen.getByText(/POKÉDEX/i)).toBeInTheDocument()
        // Should eventually load
        await waitFor(() => {
            expect(screen.getByText('bulbasaur')).toBeInTheDocument()
        })
    })

    it('renders pokemon list after loading', async () => {
        render(<App />)

        await waitFor(() => {
            expect(screen.getByText('bulbasaur')).toBeInTheDocument()
            expect(screen.getByText('ivysaur')).toBeInTheDocument()
        })

        // Check if Navbar updated (case insensitive regex)
        expect(screen.getByText(/20 Signals detected/i)).toBeInTheDocument()
    })



    it('handles pagination', async () => {
        render(<App />)

        await waitFor(() => expect(screen.getByText('bulbasaur')).toBeInTheDocument())

        // Override mock for NEXT page call
        vi.mocked(getAllPokemon).mockResolvedValueOnce({
            ...mockPokemonList,
            previous: 'prev-url',
            next: null,
            results: [{ name: 'venusaur', url: 'https://pokeapi.co/api/v2/pokemon/3/' }]
        })
        vi.mocked(getPokemon).mockResolvedValue({
            id: 3, name: 'venusaur', types: [], sprites: { front_default: '' }
        } as any)

        const nextBtn = screen.getByRole('button', { name: /Next/i })
        fireEvent.click(nextBtn)

        await waitFor(() => {
            expect(screen.getByText('venusaur')).toBeInTheDocument()
        })
    })
})
