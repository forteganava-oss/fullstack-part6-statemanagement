import { describe,it,expect,beforeEach,vi } from 'vitest'
import { render, renderHook, screen, act} from '@testing-library/react'
import { createElement } from 'react'

vi.mock('../services/anecdotes', ()=> ({
    default: {
        getAll: vi.fn(),
        createNew: vi.fn(),
        update: vi.fn(),
        erase: vi.fn(),
    }
}))

import anecdoteService from '../services/anecdotes'
import AnecdoteList from '../components/AnecdoteList'
import useAnecdoteStore, {useAnecdotes,useAnecdotesActions} from '../store'

beforeEach(()=>{
    useAnecdoteStore.setState({anecdotes: [], filter: ''})
    vi.clearAllMocks()
})

describe('useAnecdoteActions', ()=>{
    it('initialize anecdotes from the backend', async () => {
        const mockAnecdotes = [{id:1,content: 'Test1',votes:0},{id:2,content:'Test2',votes:0}]
        anecdoteService.getAll.mockResolvedValue(mockAnecdotes)
        const {result} = renderHook(()=>useAnecdotesActions())
        await act(async ()=>{
            await result.current.initialize()
        })
        const {result: anecdotesResult} = renderHook(()=> useAnecdotes())
        expect(anecdotesResult.current).toEqual(mockAnecdotes) 
         
    })
})

describe('AnecdoteList', () => {
    it('renders anecdotes from the store in descending vote order', () => {
        useAnecdoteStore.setState({
            anecdotes: [
                {id: 1, content: 'Less', votes: 1},
                {id: 2, content: 'Most', votes: 7},
                {id: 3, content: 'Medium', votes: 4},
            ],
        })

        render(createElement(AnecdoteList))

        const renderedContents = screen
            .getAllByTestId('anecdote-item')
            .map(item => item.firstElementChild.textContent)

        expect(renderedContents).toEqual(['Most', 'Medium', 'Less'])
    })
})