import { render, screen } from '@testing-library/react'
import { Navbar } from './Navbar'
import { describe, it, expect } from 'vitest'

describe('Navbar', () => {
    it('renders the logo title', () => {
        render(<Navbar count={0} loading={false} />)
        expect(screen.getByText(/POKÉDEX/i)).toBeInTheDocument()
    })

    it('displays total count when not loading', () => {
        render(<Navbar count={1350} loading={false} />)
        expect(screen.getByText(/1,350 Signals detected/i)).toBeInTheDocument()
    })

    it('displays loading state', () => {
        render(<Navbar count={0} loading={true} />)
        expect(screen.getByText(/Synchronizing…/i)).toBeInTheDocument()
    })
})
