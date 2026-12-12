
import anecdoteService from './services/anecdotes'
import { create } from 'zustand'
let clearTime = null

export const useNotificationStore = create((set) => ({
  message: null,
  actions: {
    notify: (message) => {
      if (clearTime) clearTimeout(clearTime)

      set({ message })
      clearTime = setTimeout(() => {
        set({ message: null })
        clearTime = null
      }, 5000)
    },
  },
}))
const useAnecdoteStore = create((set, get) => ({
  anecdotes: [],
  filter: '',
  actions: {
    vote: async (id) => {
      const anecdote = get().anecdotes.find(n => n.id === id)
      const updated = await anecdoteService.update(id, { ...anecdote, votes: anecdote.votes + 1 })

      set(state => ({
        anecdotes: state.anecdotes.map(an => an.id === id ? updated : an)
      })
      )
      useNotificationStore
        .getState()
        .actions.notify(`you voted '${anecdote.content}'`)
    },
    add: async (content) => {
      const newAnecdote = await anecdoteService.createNew({ content: content, votes: 0 })
      set(
        state => ({ anecdotes: [...state.anecdotes, newAnecdote] })

      )
      useNotificationStore
        .getState()
        .actions.notify('A new note was created.')
    },
    remove: async (id) => {
      await anecdoteService.erase(id)
      set(state => ({
        anecdotes: 
          state.anecdotes.filter((an) => an.id !== id)
        
      }))
      useNotificationStore
        .getState()
        .actions.notify('Anecdote deleted successfully.')

    },
    setFilter: value => set(() => ({ filter: value })),
    initialize: async () => {
      const anecdotes = await anecdoteService.getAll()
      set(() => ({ anecdotes }))
    },
  },
}))

export const useAnecdotes = () => {
  const anecdotes = useAnecdoteStore((state) => state.anecdotes)
  const filter = useAnecdoteStore((state) => state.filter)
  return anecdotes.filter(anec => anec.content.includes(filter)).toSorted((a,b) => b.votes - a.votes)
}
export const useFilter = () => useAnecdoteStore((state) => state.filter)
export const useMessage = () => useNotificationStore((state) => state.message)
export const useNotificationActions = () => useNotificationStore((state) => state.actions)
export const useAnecdotesActions = () => useAnecdoteStore((state) => state.actions)

export default useAnecdoteStore
