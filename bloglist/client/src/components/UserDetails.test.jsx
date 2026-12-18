import { render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import UserDetails from './UserDetails'

vi.mock('../hooks/useUsers', () => ({
  useUsers: () => ({
    users: [
      {
        id: 'user-1',
        name: 'Ada Lovelace',
        blogs: [{ id: 'blog-1', title: 'A visible blog' }],
      },
    ],
    isPending: false,
  }),
}))

describe('UserDetails', () => {
  it('renders the user blogs', () => {
    render(
      <MemoryRouter initialEntries={['/users/user-1']}>
        <Routes>
          <Route path="/users/:id" element={<UserDetails />} />
        </Routes>
      </MemoryRouter>
    )

    expect(screen.getByText('A visible blog')).toBeInTheDocument()
  })
})
