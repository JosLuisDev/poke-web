import type { TypeColorMap } from '../types/ui'

// Fixes AP-04 (dead helper + switch duplication), AP-11 (invalid hex), AP-04 (psychic typo)
export const TYPE_COLORS: TypeColorMap = {
    bug: '#729f3f',
    dark: '#707070',
    dragon: '#53a4cf',
    electric: '#eed535',
    fairy: '#fdb9e9',
    fighting: '#d56723',
    fire: '#fd7d24',
    flying: '#3dc7ef',
    ghost: '#7b62a3',
    grass: '#9bcc50',
    ground: '#f7de3f',
    ice: '#51c4e7',
    normal: '#a4acaf',
    poison: '#b97fc9',
    psychic: '#f366b9',  // was "pyschic" — AP-04 fix
    rock: '#a38c21',
    steel: '#9eb7b8',  // was '#9eb7b' (5 digits) — AP-11 fix
    water: '#4592c4',
}

export const getTypeColor = (typeName: string): string =>
    TYPE_COLORS[typeName as keyof TypeColorMap] ?? TYPE_COLORS.normal
