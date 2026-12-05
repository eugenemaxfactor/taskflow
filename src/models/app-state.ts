import type { Task } from './task'
import type { Project } from './project'

export interface AppState {
    tasks: Task[]
    projects: Project[]
}