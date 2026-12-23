import { Tag } from 'antd'
import { CheckCircleOutlined, ClockCircleOutlined, SyncOutlined } from '@ant-design/icons'
import type { ReactNode } from 'react'
import { STATUS_LABEL } from '@/shared/constants'
import type { TaskStatus } from '@/shared/types'

interface StatusTagProps {
  status: TaskStatus
  showIcon?: boolean
}

const STATUS_VIEW: Record<TaskStatus, { color: string; icon: ReactNode }> = {
  todo: { color: 'default', icon: <ClockCircleOutlined /> },
  in_progress: { color: 'processing', icon: <SyncOutlined /> },
  done: { color: 'success', icon: <CheckCircleOutlined /> },
}

export function StatusTag({ status, showIcon = true }: StatusTagProps) {
  const view = STATUS_VIEW[status]
  return (
    <Tag color={view.color} icon={showIcon ? view.icon : undefined}>
      {STATUS_LABEL[status]}
    </Tag>
  )
}
