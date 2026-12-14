import {useAnecdotes} from '../hooks/useAnecdotes'
const AnecdoteForm = () => {
  const {addAnecdote: addAnecdoteServer} = useAnecdotes()
  const onCreate = (event) => {
    event.preventDefault()
    const content = event.target.anecdote.value
    event.target.reset()
    addAnecdoteServer(content)
  }

  return (
    <div>
      <h3>create new</h3>
      <form onSubmit={onCreate}>
        <input name="anecdote" defaultValue={'Generate a new query anecdote with tanstack'} />
        <button type="submit">create</button>
      </form>
    </div>
  )
}

export default AnecdoteForm