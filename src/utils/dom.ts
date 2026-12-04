export function getElement<T extends Element>(
  selector: string
): T {
  const element = document.querySelector<T>(selector)

  if (!element) {
    throw new Error(`Element "${selector}" was not found`)
  }

  return element
}


export function createElement<K extends keyof HTMLElementTagNameMap>(
  tag: K,
  text: string = '',
  className: string = ''
): HTMLElementTagNameMap[K] {
  const element = document.createElement(tag)

  element.textContent = text
  element.className = className

  return element
}