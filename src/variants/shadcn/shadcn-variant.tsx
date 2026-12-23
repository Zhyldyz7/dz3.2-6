import { Search } from 'lucide-react'
import { toast } from 'sonner'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardAction, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Toaster } from '@/components/ui/sonner'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { cn } from '@/lib/utils'
import { PRIORITY_LABEL, STATUS_LABEL } from '@/shared/constants'
import { useTasks } from '@/shared/use-tasks'
import type { StatusFilter, TaskFormValues, TaskPriority } from '@/shared/types'
import { CreateTaskDialog } from './create-task-dialog'
import { StatusBadge } from './status-badge'
import { TaskActionButton } from './task-action-button'

const PRIORITY_CLASS: Record<TaskPriority, string> = {
  low: 'border-transparent bg-green-100 text-green-800',
  medium: 'border-transparent bg-amber-100 text-amber-800',
  high: 'border-transparent bg-red-100 text-red-800',
}

const filterOptions: { value: StatusFilter; label: string }[] = [
  { value: 'all', label: 'Все' },
  { value: 'todo', label: STATUS_LABEL.todo },
  { value: 'in_progress', label: STATUS_LABEL.in_progress },
  { value: 'done', label: STATUS_LABEL.done },
]

export function ShadcnVariant() {
  const { tasks, total, isLoading, advancingId, filter, setFilter, search, setSearch, createTask, advanceTask } = useTasks()

  const handleCreate = async (values: TaskFormValues) => {
    const task = await createTask(values)
    toast.success(`Задача «${task.title}» создана`)
  }

  const handleAdvance = async (id: number) => {
    try {
      const task = await advanceTask(id)
      toast(`Статус: ${STATUS_LABEL[task.status]}`)
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Ошибка')
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-2xl">Задачи</CardTitle>
        <CardDescription>Всего: {total}</CardDescription>
        <CardAction>
          <CreateTaskDialog onSubmit={handleCreate} />
        </CardAction>
      </CardHeader>

      <CardContent className="flex flex-col gap-4">
        <div className="flex flex-wrap gap-3">
          <div className="bg-muted inline-flex rounded-lg p-1">
            {filterOptions.map((option) => (
              <Button
                key={option.value}
                size="sm"
                variant="ghost"
                className={cn('h-7', filter === option.value && 'bg-background shadow-sm hover:bg-background')}
                onClick={() => setFilter(option.value)}
              >
                {option.label}
              </Button>
            ))}
          </div>
          <div className="relative w-full max-w-xs">
            <Search className="text-muted-foreground absolute top-1/2 left-2.5 size-4 -translate-y-1/2" />
            <Input
              placeholder="Поиск по названию"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-8"
            />
          </div>
        </div>

        <div className="rounded-md border">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Задача</TableHead>
                <TableHead className="w-32">Приоритет</TableHead>
                <TableHead className="w-40">Статус</TableHead>
                <TableHead className="w-28">Создана</TableHead>
                <TableHead className="w-40" />
              </TableRow>
            </TableHeader>
            <TableBody>
              {isLoading && (
                <TableRow>
                  <TableCell colSpan={5} className="text-muted-foreground h-24 text-center">
                    Загрузка...
                  </TableCell>
                </TableRow>
              )}
              {!isLoading && tasks.length === 0 && (
                <TableRow>
                  <TableCell colSpan={5} className="text-muted-foreground h-24 text-center">
                    Задач нет
                  </TableCell>
                </TableRow>
              )}
              {tasks.map((task) => (
                <TableRow key={task.id}>
                  <TableCell className="whitespace-normal">
                    <div className="font-medium">{task.title}</div>
                    {task.description && <div className="text-muted-foreground">{task.description}</div>}
                  </TableCell>
                  <TableCell>
                    <Badge className={PRIORITY_CLASS[task.priority]}>{PRIORITY_LABEL[task.priority]}</Badge>
                  </TableCell>
                  <TableCell>
                    <StatusBadge status={task.status} />
                  </TableCell>
                  <TableCell className="text-muted-foreground">{task.createdAt}</TableCell>
                  <TableCell className="text-right">
                    <TaskActionButton
                      task={task}
                      loading={advancingId === task.id}
                      disabled={advancingId !== null && advancingId !== task.id}
                      onAdvance={handleAdvance}
                    />
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </CardContent>

      <Toaster position="top-center" richColors />
    </Card>
  )
}
