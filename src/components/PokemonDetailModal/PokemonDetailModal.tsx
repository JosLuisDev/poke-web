import { useEffect } from 'react'
import { X, Ruler, Weight, Zap, Shield } from 'lucide-react'
import type { Pokemon } from '../../types/pokemon'
import { TypeBadge } from '../TypeBadge/TypeBadge'
import { getTypeColor } from '../../helper/tipoColor'

interface PokemonDetailModalProps {
    pokemon: Pokemon | null
    onClose: () => void
}

export function PokemonDetailModal({ pokemon, onClose }: PokemonDetailModalProps) {
    const isOpen = pokemon !== null

    // Close on Escape key
    useEffect(() => {
        if (!isOpen) return
        const handleKey = (e: KeyboardEvent) => {
            if (e.key === 'Escape') onClose()
        }
        window.addEventListener('keydown', handleKey)
        return () => window.removeEventListener('keydown', handleKey)
    }, [isOpen, onClose])

    // Lock body scroll when modal is open
    useEffect(() => {
        document.body.style.overflow = isOpen ? 'hidden' : ''
        return () => { document.body.style.overflow = '' }
    }, [isOpen])

    if (!pokemon) return null

    // Derive gradient from the first type
    const primaryType = pokemon.types[0]?.type.name ?? 'normal'
    const typeColor = getTypeColor(primaryType)

    return (
        <>
            {/* Backdrop */}
            <div
                className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm"
                onClick={onClose}
                aria-hidden="true"
                style={{ animation: 'fadeIn 0.2s ease-out' }}
            />

            {/* Modal panel */}
            <div
                role="dialog"
                aria-modal="true"
                aria-label={`${pokemon.name} details`}
                className="fixed inset-0 z-50 flex items-center justify-center p-4"
                style={{ animation: 'slideUp 0.2s ease-out' }}
            >
                <div className="relative w-full max-w-sm rounded-2xl overflow-hidden border border-slate-700 shadow-2xl shadow-black/50"
                    style={{ background: '#0f172a' }}
                >
                    {/* Type-gradient header */}
                    <div
                        className="relative px-6 pt-6 pb-16 flex flex-col items-center gap-1"
                        style={{
                            background: `linear-gradient(135deg, ${typeColor}33 0%, #0f172a 100%)`,
                            borderBottom: `1px solid ${typeColor}33`,
                        }}
                    >
                        {/* Close button */}
                        <button
                            onClick={onClose}
                            className="absolute top-3 right-3 p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-700/50 transition-all duration-150"
                            aria-label="Close modal"
                        >
                            <X size={16} />
                        </button>

                        {/* Pokémon ID */}
                        <span className="text-xs font-medium text-slate-500 tabular-nums">
                            #{String(pokemon.id).padStart(3, '0')}
                        </span>

                        {/* Name */}
                        <h2 className="text-2xl font-extrabold text-white capitalize tracking-tight">
                            {pokemon.name}
                        </h2>

                        {/* Type badges */}
                        <div className="flex flex-wrap gap-1.5 justify-center mt-1">
                            {pokemon.types.map((t) => (
                                <TypeBadge key={t.slot} typeName={t.type.name} />
                            ))}
                        </div>
                    </div>

                    {/* Sprite — overlapping header/body boundary */}
                    <div className="flex justify-center -mt-14 mb-2 relative z-10">
                        <img
                            src={pokemon.sprites.front_default ?? ''}
                            alt={pokemon.name}
                            width={128}
                            height={128}
                            className="w-32 h-32 object-contain drop-shadow-2xl"
                            style={{ filter: `drop-shadow(0 0 16px ${typeColor}66)` }}
                        />
                    </div>

                    {/* Stats row */}
                    <div className="grid grid-cols-3 gap-px bg-slate-800 border-y border-slate-800">
                        {[
                            { icon: <Ruler size={14} />, label: 'Height', value: `${(pokemon.height / 10).toFixed(1)} m` },
                            { icon: <Weight size={14} />, label: 'Weight', value: `${(pokemon.weight / 10).toFixed(1)} kg` },
                            { icon: <Zap size={14} />, label: 'Base XP', value: pokemon.base_experience },
                        ].map(({ icon, label, value }) => (
                            <div key={label} className="bg-slate-900 flex flex-col items-center py-3 gap-0.5">
                                <span className="text-slate-500">{icon}</span>
                                <span className="text-[10px] font-medium text-slate-500 uppercase tracking-wider">{label}</span>
                                <span className="text-sm font-bold text-slate-100">{value}</span>
                            </div>
                        ))}
                    </div>

                    {/* Abilities */}
                    <div className="px-6 py-4">
                        <div className="flex items-center gap-2 mb-3">
                            <Shield size={13} className="text-slate-500" />
                            <span className="text-[10px] font-semibold uppercase tracking-widest text-slate-500">
                                Abilities
                            </span>
                        </div>
                        <ul className="space-y-1.5">
                            {pokemon.abilities.map((a) => (
                                <li
                                    key={a.slot}
                                    className="flex items-center gap-2"
                                >
                                    <span className="text-[10px] font-bold text-slate-600 w-4 text-right tabular-nums">
                                        {a.slot}.
                                    </span>
                                    <span className="text-sm font-medium text-slate-200 capitalize">
                                        {a.ability.name.replace('-', ' ')}
                                    </span>
                                    {a.is_hidden && (
                                        <span className="text-[9px] font-semibold uppercase tracking-wider px-1.5 py-0.5 rounded-full bg-fuchsia-900/50 text-fuchsia-400 border border-fuchsia-800/50">
                                            hidden
                                        </span>
                                    )}
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Footer */}
                    <div className="px-6 pb-5 pt-1 flex justify-end border-t border-slate-800">
                        <button
                            onClick={onClose}
                            className="px-4 py-1.5 rounded-lg text-sm font-semibold border border-slate-700 text-slate-400
                hover:border-fuchsia-500 hover:text-fuchsia-400
                transition-all duration-200"
                        >
                            Close
                        </button>
                    </div>
                </div>
            </div>
        </>
    )
}
