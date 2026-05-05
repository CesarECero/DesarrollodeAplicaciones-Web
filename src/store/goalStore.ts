
import { create } from 'zustand'
import { devtools } from 'zustand/middleware'

interface Goal {
  id: number
  name: string
  description: string
  dueDate: string
}

interface GoalStore {
  goals: Goal[]
  setgoals: (goals: Goal[]) => void
  addGoal: (goal: Goal) => void
  removeGoal: (id: number) => void
}

export const useGoalStore = create<GoalStore>()(
  devtools(
    (set) => ({
      goals: [],
      setgoals: (goals) => set({ goals }, false, 'setgoals'),
      addGoal: (goal) =>
        set(
          (state) => ({ goals: [...state.goals, goal] }),
          false,
          'addGoal'
        ),
      removeGoal: (id) =>
        set(
          (state) => ({ goals: state.goals.filter((g) => g.id !== id) }),
          false,
          'removeGoal'
        ),
    }),
    { name: 'GoalStore' }
  )
)

