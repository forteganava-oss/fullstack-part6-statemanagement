import {useContext} from 'react'
import AnecdoteContext from '../AnecdoteContext'

const useAnecdoteContext = () => useContext(AnecdoteContext)

export default useAnecdoteContext