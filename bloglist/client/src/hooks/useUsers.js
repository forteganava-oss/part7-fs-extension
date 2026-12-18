import {useQuery, useQueryClient, useMutation} from '@tanstack/react-query'
import userService from '../services/userService'
import {notifyError} from '../utils/store'


export const useUsers = () => {
    const queryClient = useQueryClient()

    const result = useQuery({
        queryKey: ['users'],
        queryFn: userService.getUsers,
        refetchOnWindowFocus: false,
    })
    if (result.isError) notifyError(result.error)


    return {
        users: result.data,
        isPending: result.isPending,
        
    }
}