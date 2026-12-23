import { CheckCircle2, Circle, Loader } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { cn } from '@/lib/utils'
import { STATUS_LABEL } from '@/shared/constants'
import type { TaskStatus } from '@/shared/types'

interface StatusBadgeProps {
  status: TaskStatus
  showIcon?: boolean
  className?: string
}

const STATUS_VIEW: Record<TaskStatus, { className: string; icon: LucideIcon }> = {
  todo: { className: 'border-zinc-200 bg-zinc-50 text-zinc-700', icon: Circle },
  in_progress: { className: 'border-sky-200 bg-sky-50 text-sky-700', icon: Loader },
  done: { className: 'border-emerald-200 bg-emerald-50 text-emerald-700', icon: CheckCircle2 },
}

export function StatusBadge({ status, showIcon = true, className }: StatusBadgeProps) {
  const { className: viewClass, icon: Icon } = STATUS_VIEW[status]
  return (
    <Badge variant="outline" className={cn(viewClass, className)}>
      {showIcon && <Icon />}
      {STATUS_LABEL[status]}
    </Badge>
  )
}
