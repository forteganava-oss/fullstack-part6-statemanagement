import anecdoteService from './services/anecdotes'
import { create } from 'zustand'



const useAnecdoteStore = create((set,get) => ({
  anecdotes: [],
  filter: '',
  actions: {
    vote: async (id) => {
      const anecdote = get().anecdotes.find(n => n.id === id)
      const updated = await anecdoteService.update(id,{...anecdote, votes: anecdote.votes +1})
      set(state => ({
        anecdotes: state.anecdotes.map(an => an.id === id ? updated : an)
      })
    )
    },
    add: async (content) => {
      const newAnecdote = await anecdoteService.createNew({content: content, votes: 0})
      set(
      state => ({ anecdotes : [...state.anecdotes, newAnecdote] })
    )
    },
    setFilter: value => set(()=> ({filter: value})),
    initialize: async () => {
      const anecdotes = await anecdoteService.getAll()
      set (() => ({anecdotes}))
    }
  },
}))

export const useAnecdotes = () => {
  const anecdotes = useAnecdoteStore((state) => state.anecdotes)
  const filter = useAnecdoteStore((state) => state.filter)
  return anecdotes.filter(anec => anec.content.includes(filter))
}
export const useFilter = () => useAnecdoteStore((state) => state.filter)
export const useAnecdotesActions = () => useAnecdoteStore((state) => state.actions)
