import useAnecdoteContext from '../hooks/useAnecdoteContext'

const Notification = () => {
  const {message} = useAnecdoteContext()
  if (!message) return null
  const style = {
    border: message.type === 'success' ? 'solid green 2px' : 'solid red 2px',
    padding: 10,
    maxWidth: '400px',
    marginBottom: 5,
  }
  

  

  return <div data-testid="notification" style={style}>{message.text}</div>
}

export default Notification
