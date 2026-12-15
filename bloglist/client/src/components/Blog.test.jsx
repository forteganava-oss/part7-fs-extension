import { fireEvent, render, screen, waitFor } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { MemoryRouter } from 'react-router-dom'
import Blog from './Blog'

describe('Blog', () => {
  it('renders the title and author, hides  URL and likes by default', () => {
    const blog = {
      id: 'blog-1',
      title: 'Testing React components',
      author: 'Ada Lovelace',
      url: 'https://example.com/testing',
      likes: 7,
      user: 'user-1',
    }

    render(
      <MemoryRouter>
        <Blog
          blogs={[blog]}
          user={{ id: 'user-1' }}
          setUser={vi.fn()}
          setNM={vi.fn()}
        />
      </MemoryRouter>
    )

    expect(screen.getByRole('heading', { name: blog.title })).toBeInTheDocument()
    expect(screen.getByText(`By ${blog.author}`)).toBeInTheDocument()
    expect(screen.queryByText(blog.url)).not.toBeInTheDocument()
    expect(screen.queryByText(`${blog.likes} likes`)).not.toBeInTheDocument()
  })

  it('shows details button is clicked', () => {
    const blog = {
      id: 'blog-1',
      title: 'Testing React components',
      author: 'Ada Lovelace',
      url: 'https://example.com/testing',
      likes: 7,
      user: 'user-1',
    }

    render(
      <MemoryRouter>
        <Blog
          blogs={[blog]}
          user={{ id: 'user-1' }}
          setUser={vi.fn()}
          setNM={vi.fn()}
        />
      </MemoryRouter>
    )

    fireEvent.click(screen.getByRole('button', { name: 'view' }))

    expect(screen.getByRole('link', { name: 'Visit blog' })).toHaveAttribute('href', blog.url)
    expect(screen.getByText(`${blog.likes} likes`)).toBeInTheDocument()
  })

  it('like button is clicked twice', () => {
    const blog = {
      id: 'blog-1',
      title: 'Testing React components',
      author: 'Ada Lovelace',
      url: 'https://example.com/testing',
      likes: 7,
      user: 'user-1',
    }
    const onLike = vi.fn()

    render(
      <MemoryRouter>
        <Blog
          blogs={[blog]}
          user={{ id: 'user-1' }}
          onLike={onLike}
          setUser={vi.fn()}
          setNM={vi.fn()}
        />
      </MemoryRouter>
    )

    fireEvent.click(screen.getByRole('button', { name: 'view' }))
    const likeButton = screen.getByRole('button', { name: 'Like' })
    fireEvent.click(likeButton)
    fireEvent.click(likeButton)

    expect(onLike).toHaveBeenCalledTimes(2)
  })

  it('lets the creator delete the blog after confirming', async () => {
    const blog = {
      id: 'blog-1',
      title: 'Testing React components',
      author: 'Ada Lovelace',
      url: 'https://example.com/testing',
      likes: 7,
      user: 'user-1',
    }
    const onDelete = vi.fn().mockResolvedValue(true)
    const confirm = vi.spyOn(window, 'confirm').mockReturnValue(true)

    render(
      <MemoryRouter>
        <Blog blogs={[blog]} user={{ id: 'user-1' }} onDelete={onDelete} />
      </MemoryRouter>
    )

    fireEvent.click(screen.getByRole('button', { name: 'view' }))
    fireEvent.click(screen.getByRole('button', { name: 'Delete' }))

    await waitFor(() => expect(onDelete).toHaveBeenCalledWith(blog))
    confirm.mockRestore()
  })
})
