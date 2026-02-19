import { getTypeColor } from '../../helper/tipoColor'

interface TypeBadgeProps {
    typeName: string
}

export function TypeBadge({ typeName }: TypeBadgeProps) {
    const color = getTypeColor(typeName)

    return (
        <span
            className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-semibold uppercase tracking-wider border border-white/10 text-white"
            style={{ backgroundColor: color + 'cc' }} // cc = ~80% opacity
            aria-label={`Type: ${typeName}`}
        >
            {typeName}
        </span>
    )
}
