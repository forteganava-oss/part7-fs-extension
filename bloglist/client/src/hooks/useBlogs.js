import {useQuery, useQueryClient, useMutation} from '@tanstack/react-query'
import blogService from '../services/blogService'


export const useBlogs = () => {
    const queryClient = useQueryClient()

    const result = useQuery({
        queryKey: ['blogs'],
        queryFn: blogService.getAll,
        refetchOnWindowFocus: false,
    })

    const newBlogMutation = useMutation({
        mutationFn: blogService.create,
        onSuccess: (newBlog) => {
            const blogs = queryClient.getQueryData(['blogs'])
            queryClient.setQueryData(['blogs'], blogs.concat(newBlog))
        }
    })
    const deleteBlogMutation = useMutation({
        mutationFn: blogService.remove,
        onSuccess: (_data,id) => {
            const blogs = queryClient.getQueryData(['blogs'])
            queryClient.setQueryData(['blogs'], blogs.filter((blog => blog.id !== id)))
        }
    })
    const likeBlogMutation = useMutation({
        mutationFn: blogService.like,
        onSuccess: (updatedBlog) => {
            
            const blogs = queryClient.getQueryData(['blogs'])
            queryClient.setQueryData(['blogs'], blogs.map((blog) => blog.id === updatedBlog.id ? updatedBlog : blog ))
        }
    })

    return {
        blogs: result.data,
        isPending: result.isPending,
        isError: result.isError,
        error: result.error,
        addBlog: (newBlog) => newBlogMutation.mutate(newBlog),
        deleteBlog: (id) => deleteBlogMutation.mutate(id),
        updateBlog: (id) => likeBlogMutation.mutate(id),
    }

    
}