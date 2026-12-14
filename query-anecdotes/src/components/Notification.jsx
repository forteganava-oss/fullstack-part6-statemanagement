import useAnecdoteContext from '../hooks/useAnecdoteContext'

const Notification = () => {
  const style = {
    border: "solid green 2px",
    padding: 10,
    maxWidth: '400px',
    marginBottom: 5,
  }
  const {message} = useAnecdoteContext()

  if (!message) return null

  return <div data-testid="notification" style={style}>{message}</div>
}

export default Notification
