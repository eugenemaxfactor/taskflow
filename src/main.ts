import './style.css'
import { getElement, createElement } from './utils/dom'
import type { Task } from './models/task'
import type { Project } from './models/project'

const app = getElement<HTMLDivElement>('#app')

const description = createElement(
  'p',
  'Manage your projects and tasks',
  'app-description'
)

const createTaskButton = createElement(
  'button',
  'Create task',
  'create-task-button'
)

const title = createElement('h1', 'TaskFlow', 'app-title')

app.append(title, description, createTaskButton)

createTaskButton.addEventListener('click', () => {
  console.log('Create task clicked');
}
)

const testTask: Task = {
  id: 'task-001',
  title: 'Learn TypeScript',
  description: 'Practice interfaces and union types',
  status: 'todo',
  priority: 'high',
  createdAt: new Date().toISOString(),
  deadline: null,
  projectId: null
}

const project: Project = {
  id: 'project-001',
  name: 'Learn TypeScript',
  description: 'Practice TypeScript development',
  createdAt: new Date().toISOString()
}

const task: Task = {
  id: 'task-001',
  title: 'Learn interfaces',
  description: 'Understand TypeScript interfaces',
  status: 'todo',
  priority: 'high',
  createdAt: new Date().toISOString(),
  deadline: null,
  projectId: project.id
}

console.log(testTask.title)
console.log(project.name)
console.log(task.title)
