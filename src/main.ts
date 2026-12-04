import './style.css'
import { getElement, createElement } from './utils/dom'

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