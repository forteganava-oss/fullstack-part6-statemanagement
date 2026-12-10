import {useAnecdotesActions} from '../store'

const AnecdoteForm = () => {
    const {add} = useAnecdotesActions()
    const addAnecdote = (e) => {
    e.preventDefault()
    const anecdoteToAdd = e.target.anecdote.value
    add(anecdoteToAdd)
    e.target.reset()
  }
    return (
        <>
            <h2>create new</h2>
            <form onSubmit={addAnecdote}>
                <div>
                    <input data-testid="new" name="anecdote" />
                </div>
                <button type="submit">create</button>
            </form>
        </>
    )
}

export default AnecdoteForm