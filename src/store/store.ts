import type { AppState } from '../models/app-state'
import { initialState } from '../data/mock-data'
import type { Task } from '../models/task'

const state: AppState = structuredClone(initialState)

export function getTasks(): Task[] {
    return structuredClone(state.tasks)
}