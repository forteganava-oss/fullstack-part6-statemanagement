import {useFilter, useAnecdotesActions} from '../store'



const Filter = () => {
    const filter = useFilter()
    const {setFilter} = useAnecdotesActions()
    const handleChange = (e) => {
        setFilter(e.target.value)

    }
    
    const style = { marginBottom: 10,
        
    }

    return (
        <div style = {style}>
            filter <input onChange={handleChange} data-testid="filter" value={filter}/>
            
        </div>
    )
}
export default Filter