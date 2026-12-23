import { Button } from 'antd'
import { NEXT_ACTION_LABEL, NEXT_STATUS } from '@/shared/constants'
import type { Task } from '@/shared/types'

export type ActionButtonSize = 'small' | 'middle' | 'large'

export interface TaskActionButtonProps {
  task: Task
  loading?: boolean
  disabled?: boolean
  size?: ActionButtonSize
  onAdvance: (id: number) => void | Promise<unknown>
}

export function TaskActionButton({ task, loading = false, disabled = false, size = 'small', onAdvance }: TaskActionButtonProps) {
  const isFinished = NEXT_STATUS[task.status] === null

  return (
    <Button
      type={task.status === 'in_progress' ? 'primary' : 'default'}
      size={size}
      loading={loading}
      disabled={disabled || isFinished}
      onClick={() => onAdvance(task.id)}
    >
      {NEXT_ACTION_LABEL[task.status]}
    </Button>
  )
}
