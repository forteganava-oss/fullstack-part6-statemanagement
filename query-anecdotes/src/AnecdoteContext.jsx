import {createContext,useState} from 'react'

const AnecdoteContext = createContext()
export default AnecdoteContext

export const AnecdoteContextProvider = (props) => {
    const [message,setMessage] = useState(null)
    const notify = (message) => {
        setMessage(message)
        setTimeout(()=>{
            setMessage(null)
        },5000)
    }
    return (
        <AnecdoteContext.Provider value={{message,setMessage,notify}}>
            {props.children}
        </AnecdoteContext.Provider>
    )
}