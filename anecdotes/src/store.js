
import { create } from 'zustand'
import anecdotes from './services/anecdotes';


const useAnecdoteStore = create((set) => ({
  anecdotes: [],
  filter: '',
  actions: {
    vote: id => set(
      state => ({
        anecdotes: state.anecdotes.map(anecdote => 
          anecdote.id === id ? {...anecdote, votes: anecdote.votes +1} : anecdote
        )
      })
    ),
    add: anecdote => set(
      state => ({ anecdotes : [...state.anecdotes, asObject(anecdote)] })
    ),
    setFilter: value => set(()=> ({filter: value})),
    initialize: anecdotes => set(() => ({anecdotes}))
  },
}))

export const useAnecdotes = () => {
  const anecdotes = useAnecdoteStore((state) => state.anecdotes)
  const filter = useAnecdoteStore((state) => state.filter)
  return anecdotes.filter(anec => anec.content.includes(filter))
}
export const useFilter = () => useAnecdoteStore((state) => state.filter)
export const useAnecdotesActions = () => useAnecdoteStore((state) => state.actions)
