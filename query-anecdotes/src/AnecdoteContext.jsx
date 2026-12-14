import {createContext,useState} from 'react'

const AnecdoteContext = createContext()
export default AnecdoteContext

export const AnecdoteContextProvider = (props) => {
    const [message,setMessage] = useState(null)
    return (
        <AnecdoteContext.Provider value={{message,setMessage}}>
            {props.children}
        </AnecdoteContext.Provider>
    )
}