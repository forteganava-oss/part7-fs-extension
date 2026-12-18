import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { act, renderHook, waitFor } from '@testing-library/react'
import { createElement } from 'react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import blogService from '../services/blogService'
import { useBlogs } from './useBlogs'

describe('useBlogs comment mutation', () => {
  afterEach(() => {
    vi.restoreAllMocks()
  })

  it('passes the blog id separately from the comment body', async () => {
    const updatedBlog = { id: 'blog-1', comments: ['Nice post'] }
    const getAll = vi.spyOn(blogService, 'getAll').mockResolvedValue([updatedBlog])
    const addComment = vi.spyOn(blogService, 'addComment').mockResolvedValue(updatedBlog)
    const queryClient = new QueryClient({
      defaultOptions: { queries: { retry: false } },
    })
    const wrapper = ({ children }) =>
      createElement(QueryClientProvider, { client: queryClient }, children)
    const { result } = renderHook(() => useBlogs(), { wrapper })

    await waitFor(() => expect(getAll).toHaveBeenCalled())
    act(() => {
      result.current.newComment({ id: 'blog-1', comment: 'Nice post' })
    })
    await waitFor(() => {
      expect(addComment).toHaveBeenCalledWith('blog-1', { comment: 'Nice post' })
    })

    queryClient.clear()
  })
})
