import { describe,it,expect,beforeEach,afterEach,vi } from 'vitest'
import { cleanup, render, renderHook, screen, act} from '@testing-library/react'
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
afterEach(cleanup)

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

    it('voting increases the number of votes', async () => {
        const anecdote = {id:1,content: 'Test1',votes:0}
        useAnecdoteStore.setState({anecdotes: [anecdote]})
        anecdoteService.update.mockResolvedValue({...anecdote,votes:1})
        const {result} = renderHook(()=> useAnecdotesActions())
        await act(async () => {
            await result.current.vote(1)

        })
        const {result: anecdotesResult} = renderHook(()=>useAnecdotes())
        expect(anecdotesResult.current[0].votes).toBe(1)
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

    it('renders only anecdotes matching the store filter', () => {
        useAnecdoteStore.setState({
            filter: 'bike',
            anecdotes: [
                {id: 1, content: 'Most accidents occur by bike, they are fragile', votes: 0},
                {id: 2, content: 'Pogacar is the best rider with a great bike', votes: 3},
                {id: 3, content: 'Great riders won the tour of France', votes: 7},
            ],
        })

        render(createElement(AnecdoteList))

        const renderedContents = screen
            .getAllByTestId('anecdote-item')
            .map(item => item.firstElementChild.textContent)

        expect(renderedContents).toEqual([
            'Pogacar is the best rider with a great bike',
            'Most accidents occur by bike, they are fragile',
        ])
        expect(screen.queryByText('Great riders won the tour of France')).toBeNull()
    })    
})