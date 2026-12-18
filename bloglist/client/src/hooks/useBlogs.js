import {useQuery, useQueryClient, useMutation} from '@tanstack/react-query'
import blogService from '../services/blogService'
import { notifyError, notifySuccess } from '../utils/store'


export const useBlogs = () => {
    const queryClient = useQueryClient()

    const handleError = (error,fallbackMessage) => {
        notifyError(error.response?.data?.error||error.message||fallbackMessage)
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
            notifySuccess(`Blog '${newBlog.title}' successfully created`)
        },
        onError: (error) => handleError(error,'Could not add a new blog')
    })

   
    const deleteBlogMutation = useMutation({
        mutationFn: blogService.remove,
        onSuccess: (_data,id) => {
            queryClient.setQueryData(['blogs'], blogs => (blogs ?? []).filter(blog => blog.id !== id))
            notifySuccess('Blog successfully deleted')
        },
        onError: (error) => handleError(error,'Could not delete blog')
    })
    const likeBlogMutation = useMutation({
        mutationFn: blogService.like,
        onSuccess: (updatedBlog) => {
            queryClient.setQueryData(['blogs'], blogs =>
                (blogs ?? []).map(blog => blog.id === updatedBlog.id ? updatedBlog : blog)
            )
        },
        onError: (error) => handleError(error, 'Could not update likes')
    })

    const commentBlogMutation = useMutation({
        mutationFn: ({ id, comment }) => blogService.addComment(id, { comment }),
        onSuccess: (updatedBlog) => {
            queryClient.setQueryData(['blogs'], blogs => 
            (blogs ?? []).map(blog => blog.id === updatedBlog.id ? updatedBlog : blog),
            
            )
            notifySuccess('Comment successfully added')
        },
        onError: (error) => handleError(error, 'Could not add comment')
    })

    return {
        blogs: result.data,
        isPending: result.isPending,
        isError: result.isError,
        error: result.error,
        isAdding: newBlogMutation.isPending,
        isDeleting: deleteBlogMutation.isPending,
        isUpdating: likeBlogMutation.isPending,
        isCommenting: commentBlogMutation.isPending,
        addBlog: newBlogMutation.mutate,
        deleteBlog: deleteBlogMutation.mutate,
        updateBlog: likeBlogMutation.mutate,
        newComment: commentBlogMutation.mutate, 
    }

    
}