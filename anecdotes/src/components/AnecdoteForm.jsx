import {useAnecdotesActions} from '../store'
import anecdoteService from '../services/anecdotes'

const AnecdoteForm = () => {
    const {add} = useAnecdotesActions()
    const addAnecdote = async (e) => {
    e.preventDefault()
    const anecdoteToAdd = {"content":  e.target.anecdote.value, "votes": 0}
    const newAnecdote = await anecdoteService.createNew(anecdoteToAdd)
    add(newAnecdote)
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