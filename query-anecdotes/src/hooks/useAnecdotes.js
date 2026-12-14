import {useQuery,useMutation,useQueryClient} from '@tanstack/react-query'
import {getAnecdotes,createAnecdote,updateAnecdote} from '../requests'


export const useAnecdotes = () =>{
    const queryClient = useQueryClient()
    const result = useQuery({
        queryKey: ['anecdotes'],
        queryFn: getAnecdotes,
        refetchOnWindowFocus: false,
        retry: 1,
         
    })
    const newAnecdoteMutation = useMutation({
        
        mutationFn: createAnecdote,
        onSuccess: (newAnecdote) => {
            const anecdotes = queryClient.getQueryData(['anecdotes'])
            
            queryClient.setQueryData(['anecdotes'], anecdotes.concat(newAnecdote)) 
        }    
    })
    const updateAnectodeMutation = useMutation({
        mutationFn: updateAnecdote,
        onSuccess: (updatedAnecdote) => {
            const anecdotes = queryClient.getQueryData(['anecdotes'])
            queryClient.setQueryData(['anecdotes'], anecdotes.map((a) => a.id === updatedAnecdote.id ? updatedAnecdote : a))
        }
    })

    return ({
        anecdotes: result.data,
        isPending: result.isPending,
        isError: result.isError,
        addAnecdote: (content,options) => newAnecdoteMutation.mutate({content,votes: 0},options),
        vote: (anecdote,options) => updateAnectodeMutation.mutate({...anecdote, votes: anecdote.votes +1},options)
    })
}

