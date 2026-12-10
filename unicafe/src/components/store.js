import {create} from 'zustand'
import { useShallow } from 'zustand/react/shallow';

const useFeedStore = create(set => ({
    good: 0,
    neutral: 0,
    bad: 0,
    actions: {
        good: () => set(state => ({good: state.good +1})),
        bad: () => set(state => ({bad: state.bad +1})),
        neutral: () => set(state => ({neutral: state.neutral+1}))
    }

}))

export const useValues = () => {
    const { good,bad,neutral } = useFeedStore(
        useShallow((state) => ({
            good: state.good,
            bad: state.bad,
            neutral: state.neutral,
        }))
    )
    const all = good + neutral + bad
    const average = all === 0 ? 0 : (good-bad)/all
    const positive = all === 0 ? 0 : (good/all) * 100

    return {good,bad,neutral,positive,average,all}
} 

export const useActions = () => useFeedStore(state => state.actions)
