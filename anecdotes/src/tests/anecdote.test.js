import { describe,it,expect,beforeEach,vi } from 'vitest'
import { renderHook, act} from '@testing-library/react'

vi.mock('../services/anecdotes', ()=> ({
    default: {
        getAll: vi.fn(),
        createNew: vi.fn(),
        update: vi.fn(),
        erase: vi.fn(),
    }
}))

import anecdoteService from '../services/anecdotes'
import useAnecdoteStore, {useAnecdotes,useFilter,useAnecdotesActions} from '../store'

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