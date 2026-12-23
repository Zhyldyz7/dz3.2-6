export type TaskStatus = 'todo' | 'in_progress' | 'done'

export type TaskPriority = 'low' | 'medium' | 'high'

export interface Task {
  id: number
  title: string
  description?: string
  priority: TaskPriority
  status: TaskStatus
  createdAt: string
}

export interface TaskFormValues {
  title: string
  description?: string
  priority: TaskPriority
}

export type StatusFilter = TaskStatus | 'all'
