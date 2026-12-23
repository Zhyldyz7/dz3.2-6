import { Loader2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { NEXT_ACTION_LABEL, NEXT_STATUS } from '@/shared/constants'
import type { Task } from '@/shared/types'

export type ActionButtonSize = 'sm' | 'default' | 'lg'

export interface TaskActionButtonProps {
  task: Task
  loading?: boolean
  disabled?: boolean
  size?: ActionButtonSize
  onAdvance: (id: number) => void | Promise<unknown>
}

export function TaskActionButton({ task, loading = false, disabled = false, size = 'sm', onAdvance }: TaskActionButtonProps) {
  const isFinished = NEXT_STATUS[task.status] === null

  return (
    <Button
      variant={task.status === 'in_progress' ? 'default' : 'outline'}
      size={size}
      disabled={loading || disabled || isFinished}
      aria-busy={loading}
      onClick={() => onAdvance(task.id)}
    >
      {loading && <Loader2 className="animate-spin" />}
      {NEXT_ACTION_LABEL[task.status]}
    </Button>
  )
}
