export type TaskStatus = 'todo' | 'in-progress' | 'done'

export type TaskPriority = 'low' | 'medium' | 'high'

export interface Task {
  id: string
  title: string
  description: string
  status: TaskStatus
  priority: TaskPriority

  // ISO 8601 datetime in UTC
  createdAt: string

  // YYYY-MM-DD or null
  deadline: string | null

  // ID of the related project or null
  projectId: string | null
}