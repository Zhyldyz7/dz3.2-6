import { useCallback, useEffect, useMemo, useState } from 'react'
import { createTaskApi } from './api'
import type { StatusFilter, Task, TaskFormValues } from './types'

export function useTasks() {
  const api = useMemo(() => createTaskApi(), [])
  const [tasks, setTasks] = useState<Task[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [advancingId, setAdvancingId] = useState<number | null>(null)
  const [filter, setFilter] = useState<StatusFilter>('all')
  const [search, setSearch] = useState('')

  useEffect(() => {
    let cancelled = false
    api.getAll().then((data) => {
      if (!cancelled) {
        setTasks(data)
        setIsLoading(false)
      }
    })
    return () => {
      cancelled = true
    }
  }, [api])

  const createTask = useCallback(
    async (values: TaskFormValues): Promise<Task> => {
      const task = await api.create(values)
      setTasks((prev) => [task, ...prev])
      return task
    },
    [api]
  )

  const advanceTask = useCallback(
    async (id: number): Promise<Task> => {
      setAdvancingId(id)
      try {
        const updated = await api.advance(id)
        setTasks((prev) => prev.map((t) => (t.id === id ? updated : t)))
        return updated
      } finally {
        setAdvancingId(null)
      }
    },
    [api]
  )

  const visibleTasks = useMemo(() => {
    const query = search.trim().toLowerCase()
    return tasks.filter(
      (t) => (filter === 'all' || t.status === filter) && (!query || t.title.toLowerCase().includes(query))
    )
  }, [tasks, filter, search])

  return {
    tasks: visibleTasks,
    total: tasks.length,
    isLoading,
    advancingId,
    filter,
    setFilter,
    search,
    setSearch,
    createTask,
    advanceTask,
  }
}
