export interface Project {
  readonly id: string
  name: string
  description: string

  // ISO 8601 datetime in UTC
  readonly createdAt: string
}