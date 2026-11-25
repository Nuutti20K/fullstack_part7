import { useAnecdotes } from '../hooks'

const AnecdoteList = () => {
  const {anecdotes, deleteAnecdote } = useAnecdotes()

  const handleRemove = (anecdote) => {
    deleteAnecdote(anecdote.id)
  }

  return (
  <div>
    <h2>Anecdotes</h2>
    <ul>
      {anecdotes.map(anecdote => (
        <li key={anecdote.id}>
          {anecdote.content}
          <button onClick={() => handleRemove(anecdote)}>delete</button>
        </li>
      ))}
    </ul>
  </div>
  )
  
}

export default AnecdoteList

