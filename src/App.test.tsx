import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { describe, expect, it } from 'vitest'
import App from './App'

describe('App', () => {
    it('renders the home screen', () => {
        render(
            <MemoryRouter initialEntries={['/']}>
                <App />
            </MemoryRouter>,
        )

        expect(screen.getByRole('heading', { name: 'Prepare for your next adventure' })).toBeInTheDocument()
        expect(screen.getByRole('heading', { name: 'Quick start' })).toBeInTheDocument()
    })

    it('renders the campaigns workspace', () => {
        render(
            <MemoryRouter initialEntries={['/campaigns']}>
                <App />
            </MemoryRouter>,
        )

        expect(screen.getByRole('heading', { name: 'Campaigns' })).toBeInTheDocument()
        expect(screen.getByText('No campaigns yet')).toBeInTheDocument()
    })
})
