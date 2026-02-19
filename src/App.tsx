import { useState, useEffect, useCallback } from 'react'
import { getAllPokemon, getPokemon } from './services/pokemon'
import type { Pokemon, PokemonListResponse } from './types/pokemon'
import { Navbar } from './components/Navbar/Navbar'
import { PokemonCard } from './components/PokemonCard/PokemonCard'
import { SkeletonCard } from './components/SkeletonCard/SkeletonCard'
import { PokemonDetailModal } from './components/PokemonDetailModal/PokemonDetailModal'
import { AlertCircle, RefreshCw } from 'lucide-react'

const INITIAL_URL = import.meta.env.VITE_POKEAPI_BASE_URL as string

function App() {
    const [infoPokemon, setInfoPokemon] = useState<Pokemon[]>([])
    const [nextPageUrl, setNextPageUrl] = useState<string | null>(null)
    const [prevPageUrl, setPrevPageUrl] = useState<string | null>(null)
    const [totalCount, setTotalCount] = useState(0)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState<string | null>(null)
    const [selectedPokemon, setSelectedPokemon] = useState<Pokemon | null>(null)

    const loadPokemon = useCallback(async (url: string) => {
        setLoading(true)
        setError(null)
        try {
            const response: PokemonListResponse = await getAllPokemon(url)

            setNextPageUrl(response.next)
            setPrevPageUrl(response.previous)
            setTotalCount(response.count)
            const detail = await Promise.all(
                response.results.map((p) => getPokemon(p.url))
            )
            setInfoPokemon(detail)
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Failed to load Pokémon data')
        } finally {
            setLoading(false)
        }
    }, [])

    useEffect(() => {
        loadPokemon(INITIAL_URL)
    }, [loadPokemon])

    const handleNext = () => { if (nextPageUrl) loadPokemon(nextPageUrl) }
    const handlePrev = () => { if (prevPageUrl) loadPokemon(prevPageUrl) }
    const handleOpen = (pokemon: Pokemon) => setSelectedPokemon(pokemon)
    const handleClose = () => setSelectedPokemon(null)

    // Layout Strategy:
    // - h-screen flex-col overflow-hidden: The "Desktop App" shell. Window never scrolls.
    // - Navbar: Fixed at top.
    // - Main: flex-1 overflow-y-auto: The SCROLLABLE container.
    //   - On large screens where content fits, this scrollbar won't appear (desired "no scroll").
    //   - On smaller screens, it enables scrolling safely (fixing the cutoff issue).
    // - Pagination: Fixed/Absolute at bottom, ensuring it doesn't cover content (using padding-bottom on grid).

    return (
        <div className="h-screen flex flex-col bg-slate-950 font-sans selection:bg-yellow-500/30 overflow-hidden">
            <Navbar count={totalCount} loading={loading} />

            {/* Main scrollable area */}
            <main className="flex-1 w-full max-w-[1920px] mx-auto flex flex-col overflow-y-auto overflow-x-hidden relative scroll-smooth focus:scroll-auto"
                style={{ scrollbarGutter: 'stable' }}>

                <div className="flex-1 min-h-0 px-6 sm:px-8 py-4 pb-24 flex flex-col justify-center">
                    {/* Error state */}
                    {error && (
                        <div className="flex flex-col items-center justify-center gap-6 py-24 m-auto">
                            <AlertCircle size={48} className="text-red-500" />
                            <p className="text-slate-400 font-medium text-center max-w-sm leading-relaxed">{error}</p>
                            <button
                                onClick={() => loadPokemon(INITIAL_URL)}
                                className="flex items-center gap-2 px-6 py-2.5 rounded-xl border border-slate-800 text-slate-300 hover:border-yellow-500 hover:text-yellow-400 hover:bg-yellow-500/5 transition-all duration-300 font-semibold text-sm"
                            >
                                <RefreshCw size={16} />
                                Try again
                            </button>
                        </div>
                    )}

                    {/* Pokémon grid */}
                    {!error && (
                        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 2xl:grid-cols-6 gap-4 xl:gap-6 justify-items-center w-full max-w-7xl mx-auto">
                            {loading
                                ? Array.from({ length: 20 }).map((_, i) => <SkeletonCard key={i} />)
                                : infoPokemon.map((pokemon) => (
                                    <PokemonCard
                                        key={pokemon.id}
                                        pokemon={pokemon}
                                        onOpen={handleOpen}
                                    />
                                ))}
                        </div>
                    )}
                </div>
            </main>

            {/* Pagination - Fixed Overlay */}
            {!error && (
                <div className="fixed bottom-6 left-0 right-0 z-40 flex justify-center pointer-events-none">
                    <footer className="pointer-events-auto flex items-center justify-center gap-6 py-2.5 px-8 bg-slate-900/90 backdrop-blur-xl border border-slate-800/60 rounded-full shadow-2xl shadow-black/50 overflow-hidden transition-all duration-500 hover:border-slate-700 hover:bg-slate-800/90 group">
                        <button
                            onClick={handlePrev}
                            disabled={!prevPageUrl || loading}
                            aria-label="Previous page"
                            className="flex items-center gap-2 px-4 py-1.5 rounded-full font-bold text-[10px] uppercase tracking-widest text-slate-400 hover:text-yellow-400 disabled:opacity-20 disabled:cursor-not-allowed transition-all duration-300"
                        >
                            ← Prev
                        </button>

                        <div className="w-px h-5 bg-slate-800 group-hover:bg-slate-700 transition-colors" />

                        <button
                            onClick={handleNext}
                            disabled={!nextPageUrl || loading}
                            aria-label="Next page"
                            className="flex items-center gap-2 px-4 py-1.5 rounded-full font-bold text-[10px] uppercase tracking-widest text-slate-400 hover:text-yellow-400 disabled:opacity-20 disabled:cursor-not-allowed transition-all duration-300"
                        >
                            Next →
                        </button>
                    </footer>
                </div>
            )}

            {/* Detail modal */}
            <PokemonDetailModal pokemon={selectedPokemon} onClose={handleClose} />
        </div>
    )
}

export default App
