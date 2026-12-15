import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import BlogDetails from './BlogDetails'

describe('BlogDetails', () => {
  it('shows one blog and allows a logged-in user to like it', () => {
    const blog = {
      id: 'blog-1',
      title: 'A single blog',
      author: 'Test author',
      url: 'https://example.com/blog',
      likes: 3,
    }
    const onLike = vi.fn()

    render(
      <MemoryRouter initialEntries={['/blogs/blog-1']}>
        <Routes>
          <Route
            path="/blogs/:id"
            element={
              <BlogDetails
                blogs={[blog]}
                blogsLoaded={true}
                user={{ id: 'user-1' }}
                onLike={onLike}
              />
            }
          />
        </Routes>
      </MemoryRouter>
    )

    expect(screen.getByRole('heading', { name: blog.title })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: blog.url })).toHaveAttribute('href', blog.url)
    expect(screen.getByText('3 likes')).toBeInTheDocument()
    fireEvent.click(screen.getByRole('button', { name: 'Like' }))
    expect(onLike).toHaveBeenCalledWith(blog)
  })
})
