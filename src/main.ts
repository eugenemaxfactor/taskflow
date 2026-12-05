import './style.css'
import { getElement, createElement } from './utils/dom'
import type { Task } from './models/task'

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

console.log(testTask)