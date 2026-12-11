const baseUrl = 'http://localhost:3001/anecdotes'

const getAll = async() => {
    const response = await fetch(baseUrl)
    if (!response.ok) {
        throw new Error('Failed to get anecdotes')
    }
    const data = await response.json()
    return data
}

const createNew = async (anecdote) => {
    const response = await fetch(baseUrl,{
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify(anecdote)
    })
    if (!response.ok) {
        throw new Error('Failed to create new anecdote')
    }
    return await response.json()
}

const update = async (id,anecdote) => {
    const response = await fetch(`${baseUrl}/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json'},
        body: JSON.stringify(anecdote)
    })
    if (!response.ok) {
        throw new Error('Could not update votes')
    }
    return await response.json()
}

const erase = async (id) => {
    const response = await fetch(`${baseUrl}/${id}`, {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json'},
        
    })
    if (!response.ok) {
        throw new Error('Anecdote successfully deleted')
    }
    if (response.status===204) return null
    return await response.json()
}

export default {getAll, createNew, update, erase}