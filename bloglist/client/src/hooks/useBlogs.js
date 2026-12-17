import {useQuery, useQueryClient, useMutation} from '@tanstack/react-query'
import blogService from '../services/blogService'
import { notifyError } from '../utils/store'


export const useBlogs = () => {
    const queryClient = useQueryClient()

    const runMutation = async (mutation, variables, fallbackMessage) => {
        try {
            const result = await mutation.mutateAsync(variables)
            return result === undefined ? true : result
        } catch (error) {
            notifyError(error.response?.data?.error || error.message || fallbackMessage)
            return false
        }
    }

    const result = useQuery({
        queryKey: ['blogs'],
        queryFn: blogService.getAll,
        refetchOnWindowFocus: false,
    })

    const newBlogMutation = useMutation({
        mutationFn: blogService.create,
        onSuccess: (newBlog) => {
            queryClient.setQueryData(['blogs'], blogs => (blogs ?? []).concat(newBlog))
        }
    })
    const deleteBlogMutation = useMutation({
        mutationFn: blogService.remove,
        onSuccess: (_data,id) => {
            queryClient.setQueryData(['blogs'], blogs => (blogs ?? []).filter(blog => blog.id !== id))
        }
    })
    const likeBlogMutation = useMutation({
        mutationFn: blogService.like,
        onSuccess: (updatedBlog) => {
            queryClient.setQueryData(['blogs'], blogs =>
                (blogs ?? []).map(blog => blog.id === updatedBlog.id ? updatedBlog : blog)
            )
        }
    })

    return {
        blogs: result.data,
        isPending: result.isPending,
        isError: result.isError,
        error: result.error,
        isAdding: newBlogMutation.isPending,
        isDeleting: deleteBlogMutation.isPending,
        isUpdating: likeBlogMutation.isPending,
        addBlog: (newBlog) => runMutation(newBlogMutation, newBlog, 'Could not create blog'),
        deleteBlog: (id) => runMutation(deleteBlogMutation, id, 'Could not delete blog'),
        updateBlog: (id) => runMutation(likeBlogMutation, id, 'Could not like blog'),
    }

    
}