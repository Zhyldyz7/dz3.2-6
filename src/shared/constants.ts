import type { TaskPriority, TaskStatus } from './types'

export const STATUS_LABEL: Record<TaskStatus, string> = {
  todo: 'К выполнению',
  in_progress: 'В работе',
  done: 'Готово',
}

export const PRIORITY_LABEL: Record<TaskPriority, string> = {
  low: 'Низкий',
  medium: 'Средний',
  high: 'Высокий',
}

export const NEXT_STATUS: Record<TaskStatus, TaskStatus | null> = {
  todo: 'in_progress',
  in_progress: 'done',
  done: null,
}

export const NEXT_ACTION_LABEL: Record<TaskStatus, string> = {
  todo: 'Взять в работу',
  in_progress: 'Завершить',
  done: 'Готово',
}

export const TITLE_MIN = 3
export const TITLE_MAX = 60
export const DESCRIPTION_MAX = 200
