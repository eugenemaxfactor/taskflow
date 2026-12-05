import type { Project } from '../models/project'
import type { Task } from '../models/task'
import type { AppState } from '../models/app-state'

export const mockProjects: Project[] = [
  {
    id: 'project-001',
    name: 'Website Development',
    description: 'Build a company website',
    createdAt: '2026-12-01T10:00:00.000Z'
  },
  {
    id: 'project-002',
    name: 'Learn TypeScript',
    description: 'Practice TypeScript fundamentals',
    createdAt: '2026-12-02T10:00:00.000Z'
  },
  {
    id: 'project-003',
    name: 'Personal Tasks',
    description: 'Manage daily activities',
    createdAt: '2026-12-03T10:00:00.000Z'
  }
]

export const mockTasks: Task[] = [
  {
    id: 'task-001',
    title: 'Create header',
    description: 'Implement website header',
    status: 'todo',
    priority: 'high',
    createdAt: '2026-12-01T11:00:00.000Z',
    deadline: '2026-12-15',
    projectId: 'project-001'
  },
  {
    id: 'task-002',
    title: 'Build navigation',
    description: 'Create website navigation menu',
    status: 'in-progress',
    priority: 'medium',
    createdAt: '2026-12-01T12:00:00.000Z',
    deadline: '2026-12-03',
    projectId: 'project-001'
  },
  {
    id: 'task-003',
    title: 'Learn interfaces',
    description: 'Practice TypeScript interfaces',
    status: 'done',
    priority: 'high',
    createdAt: '2026-12-02T11:00:00.000Z',
    deadline: '2026-12-04',
    projectId: 'project-002'
  },
  {
    id: 'task-004',
    title: 'Learn Generics',
    description: 'Practice reusable typed functions',
    status: 'in-progress',
    priority: 'medium',
    createdAt: '2026-12-02T12:00:00.000Z',
    deadline: '2026-12-20',
    projectId: 'project-002'
  },
  {
    id: 'task-005',
    title: 'Plan weekly activities',
    description: 'Prepare a weekly schedule',
    status: 'todo',
    priority: 'low',
    createdAt: '2026-12-03T11:00:00.000Z',
    deadline: null,
    projectId: 'project-003'
  },
  {
    id: 'task-006',
    title: 'Read documentation',
    description: 'Explore JavaScript Browser API',
    status: 'todo',
    priority: 'low',
    createdAt: '2026-12-04T11:00:00.000Z',
    deadline: null,
    projectId: null
  }
]

export const initialState: AppState = {
  tasks: mockTasks,
  projects: mockProjects
}