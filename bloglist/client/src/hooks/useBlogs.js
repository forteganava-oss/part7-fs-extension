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
    return {
        blogs: result.data,
        isPending: result.isPending,
        isError: result.isError,
        error: result.error,
        addBlog: (newBlog) => newBlogMutation.mutate(newBlog)
    }

    
}