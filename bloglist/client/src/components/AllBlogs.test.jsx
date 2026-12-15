import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { MemoryRouter } from 'react-router-dom'
import AllBlogs from './AllBlogs'

describe('AllBlogs', () => {
  it('renders the supplied blog list', () => {
    render(
      <MemoryRouter>
        <AllBlogs
          blogs={[{
            id: 'blog-1',
            title: 'A visible blog',
            author: 'Test author',
            url: 'https://example.com',
            likes: 3,
          }]}
        />
      </MemoryRouter>
    )

    expect(screen.getByRole('heading', { name: 'A visible blog' })).toBeInTheDocument()
  })
})
