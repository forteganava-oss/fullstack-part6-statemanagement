import { useAnecdotes, useAnecdotesActions } from '../store'

const AnecdoteList = () => {

  const anecdotes = useAnecdotes()
  const { vote, remove } = useAnecdotesActions()
  const sortedAnecdotes = anecdotes.toSorted((a, b) => b.votes - a.votes)

  return (
    <>
      {sortedAnecdotes.map((anecdote) => (
        <div key={anecdote.id}>
          <div>{anecdote.content}</div>
          <div>
            has {anecdote.votes}
            <button onClick={() => vote(anecdote.id)}>vote</button>
            {anecdote.votes === 0
              &&
              <button onClick={() => remove(anecdote.id)}>delete</button>
            }
          </div>
        </div>
      ))}
    </>
  )
}

export default AnecdoteList