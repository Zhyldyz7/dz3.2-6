import { NEXT_STATUS } from './constants'
import type { Task, TaskFormValues } from './types'

const wait = (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms))

const initialTasks: Task[] = [
  { id: 1, title: 'Сверстать страницу входа', priority: 'high', status: 'in_progress', createdAt: '2026-12-20' },
  { id: 2, title: 'Подключить API каталога', description: 'GET /products с фильтром по категории', priority: 'medium', status: 'todo', createdAt: '2026-12-21' },
  { id: 3, title: 'Написать README', priority: 'low', status: 'done', createdAt: '2026-12-22' },
]

export function createTaskApi() {
  let tasks = [...initialTasks]
  let nextId = tasks.length + 1

  return {
    async getAll(): Promise<Task[]> {
      await wait(400)
      return [...tasks]
    },

    async create(values: TaskFormValues): Promise<Task> {
      await wait(700)
      const task: Task = {
        id: nextId++,
        title: values.title.trim(),
        description: values.description?.trim() || undefined,
        priority: values.priority,
        status: 'todo',
        createdAt: new Date().toISOString().slice(0, 10),
      }
      tasks = [task, ...tasks]
      return task
    },

    async advance(id: number): Promise<Task> {
      await wait(800)
      const task = tasks.find((t) => t.id === id)
      if (!task) throw new Error(`Задача ${id} не найдена`)
      const next = NEXT_STATUS[task.status]
      if (!next) throw new Error('Задача уже завершена')
      const updated: Task = { ...task, status: next }
      tasks = tasks.map((t) => (t.id === id ? updated : t))
      return updated
    },
  }
}

export type TaskApi = ReturnType<typeof createTaskApi>
