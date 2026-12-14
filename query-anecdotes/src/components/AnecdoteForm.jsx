import {useAnecdotes} from '../hooks/useAnecdotes'
import useAnecdoteContext from '../hooks/useAnecdoteContext'
const AnecdoteForm = () => {
  const {addAnecdote: addAnecdoteServer} = useAnecdotes()
  const {notify} = useAnecdoteContext()
  const onCreate = (event) => {
    event.preventDefault()
    const input = event.target.anecdote
    const content = input.value.trim()
    
    addAnecdoteServer(content, {
      onSuccess: () => {
        event.target.anecdote.value = ''
        notify({text: 'new anecdote created', type: 'success'})
            },
      onError: (error) => {
        notify({text: error.message, type: 'error'})
    }})
  }

  return (
    <div>
      <h3>create new</h3>
      <form onSubmit={onCreate}>
        <input name="anecdote" defaultValue={'new anecdote generated'} />
        <button type="submit">create</button>
      </form>
    </div>
  )
}

export default AnecdoteForm