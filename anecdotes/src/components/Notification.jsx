
import { useMessage } from '../store'
const Notification = () => {
  const message = useMessage()
  const style = {
    border: "solid green 2px",
    backgroundColor: 'lightgreen',
    padding: 10,
    marginBottom: 10,
  }
  if (!message) return null
  return (
    <div style={style} data-testid="notification">
      {message}
    </div>
  )
}

export default Notification
