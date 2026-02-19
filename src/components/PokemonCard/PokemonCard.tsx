import type { Pokemon } from '../../types/pokemon'
import { TypeBadge } from '../TypeBadge/TypeBadge'
import { Eye } from 'lucide-react'

interface PokemonCardProps {
    pokemon: Pokemon
    onOpen: (pokemon: Pokemon) => void
}

export function PokemonCard({ pokemon, onOpen }: PokemonCardProps) {
    const spriteUrl = pokemon.sprites.front_default

    return (
        <article
            className="glass-card p-4 xl:p-5 flex flex-col items-center text-center gap-2 xl:gap-3 group cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-fuchsia-400 w-full max-w-[200px] xl:max-w-[220px]"
            onClick={() => onOpen(pokemon)}
            onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') onOpen(pokemon) }}
            tabIndex={0}
            role="button"
            aria-label={`View details for ${pokemon.name}`}
        >
            {/* Pokémon ID - Absolute positioned to not affect centering flow */}
            <span className="absolute top-3 right-3 text-[9px] font-bold text-slate-500 tracking-widest tabular-nums uppercase select-none">
                #{String(pokemon.id).padStart(3, '0')}
            </span>

            {/* Sprite - Centered */}
            <div className="relative mt-3 xl:mt-2">
                {spriteUrl ? (
                    <img
                        src={spriteUrl}
                        alt={pokemon.name}
                        width={100}
                        height={100}
                        className="pokemon-sprite w-20 h-20 xl:w-24 xl:h-24 object-contain drop-shadow-2xl transition-transform duration-500 group-hover:scale-110"
                        loading="lazy"
                    />
                ) : (
                    <div className="w-20 h-20 xl:w-24 xl:h-24 rounded-full bg-slate-800/50 flex items-center justify-center text-slate-500 text-xs font-medium">
                        No image
                    </div>
                )}
            </div>

            {/* Info group - Centered */}
            <div className="flex flex-col items-center gap-2 xl:gap-3 w-full">
                <p className="font-extrabold text-slate-100 capitalize text-sm xl:text-base tracking-tighter group-hover:text-yellow-400 transition-colors duration-300">
                    {pokemon.name}
                </p>

                {/* Type badges - Centered */}
                <div className="flex flex-wrap gap-1 justify-center">
                    {pokemon.types.map((t) => (
                        <TypeBadge key={t.slot} typeName={t.type.name} />
                    ))}
                </div>
            </div>

            {/* CTA Layer - Compact */}
            <div
                className="mt-1 w-full flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl text-[9px] font-bold uppercase tracking-widest
          bg-slate-900/50 text-slate-500 group-hover:bg-yellow-500/10 group-hover:text-yellow-400
          transition-all duration-300"
                aria-hidden="true"
            >
                <Eye size={12} />
                Details
            </div>
        </article>
    )
}
