import { fireEvent, render, screen, waitFor } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import AddBlogForm from './AddBlogForm'

describe('AddBlogForm', () => {
  it('creates a blog and returns to the blog list', async () => {
    const createBlog = vi.fn().mockResolvedValue(true)

    render(
      <MemoryRouter initialEntries={['/create']}>
        <Routes>
          <Route
            path="/create"
            element={<AddBlogForm createBlog={createBlog} user={{ id: 'user-1', token: 'token' }} />}
          />
          <Route path="/" element={<p>All blogs</p>} />
        </Routes>
      </MemoryRouter>
    )

    fireEvent.change(screen.getByLabelText('Title'), {
      target: { value: 'Testing React components' },
    })
    fireEvent.change(screen.getByLabelText('Author'), {
      target: { value: 'Ada Lovelace' },
    })
    fireEvent.change(screen.getByLabelText('URL'), {
      target: { value: 'https://example.com/testing' },
    })
    fireEvent.click(screen.getByRole('button', { name: 'Create blog' }))

    await waitFor(() => {
      expect(createBlog).toHaveBeenCalledWith({
        title: 'Testing React components',
        author: 'Ada Lovelace',
        url: 'https://example.com/testing',
      })
    })
    expect(await screen.findByText('All blogs')).toBeInTheDocument()
  })
})
