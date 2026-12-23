import { App, Button, ConfigProvider, Empty, Input, Segmented, Space, Table, Tag, Typography } from 'antd'
import type { TableColumnsType } from 'antd'
import { PlusOutlined } from '@ant-design/icons'
import ruRU from 'antd/locale/ru_RU'
import { useState } from 'react'
import { PRIORITY_LABEL, STATUS_LABEL } from '@/shared/constants'
import { useTasks } from '@/shared/use-tasks'
import type { StatusFilter, Task, TaskFormValues, TaskPriority } from '@/shared/types'
import { CreateTaskModal } from './create-task-modal'
import { StatusTag } from './status-tag'
import { TaskActionButton } from './task-action-button'

const PRIORITY_COLOR: Record<TaskPriority, string> = {
  low: 'green',
  medium: 'gold',
  high: 'red',
}

const filterOptions: { value: StatusFilter; label: string }[] = [
  { value: 'all', label: 'Все' },
  { value: 'todo', label: STATUS_LABEL.todo },
  { value: 'in_progress', label: STATUS_LABEL.in_progress },
  { value: 'done', label: STATUS_LABEL.done },
]

function TasksPage() {
  const { message } = App.useApp()
  const { tasks, total, isLoading, advancingId, filter, setFilter, search, setSearch, createTask, advanceTask } = useTasks()
  const [isModalOpen, setIsModalOpen] = useState(false)

  const handleCreate = async (values: TaskFormValues) => {
    const task = await createTask(values)
    message.success(`Задача «${task.title}» создана`)
  }

  const handleAdvance = async (id: number) => {
    try {
      const task = await advanceTask(id)
      message.info(`Статус: ${STATUS_LABEL[task.status]}`)
    } catch (error) {
      message.error(error instanceof Error ? error.message : 'Ошибка')
    }
  }

  const columns: TableColumnsType<Task> = [
    {
      title: 'Задача',
      dataIndex: 'title',
      render: (_, task) => (
        <Space orientation="vertical" size={0}>
          <Typography.Text strong>{task.title}</Typography.Text>
          {task.description && <Typography.Text type="secondary">{task.description}</Typography.Text>}
        </Space>
      ),
    },
    {
      title: 'Приоритет',
      dataIndex: 'priority',
      width: 130,
      render: (_, task) => <Tag color={PRIORITY_COLOR[task.priority]}>{PRIORITY_LABEL[task.priority]}</Tag>,
    },
    {
      title: 'Статус',
      dataIndex: 'status',
      width: 160,
      render: (_, task) => <StatusTag status={task.status} />,
    },
    {
      title: 'Создана',
      dataIndex: 'createdAt',
      width: 120,
    },
    {
      title: '',
      key: 'action',
      width: 160,
      align: 'right',
      render: (_, task) => (
        <TaskActionButton
          task={task}
          loading={advancingId === task.id}
          disabled={advancingId !== null && advancingId !== task.id}
          onAdvance={handleAdvance}
        />
      ),
    },
  ]

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 16, flexWrap: 'wrap' }}>
        <div>
          <Typography.Title level={3} style={{ margin: 0 }}>Задачи</Typography.Title>
          <Typography.Text type="secondary">Всего: {total}</Typography.Text>
        </div>
        <Button type="primary" icon={<PlusOutlined />} onClick={() => setIsModalOpen(true)}>
          Новая задача
        </Button>
      </div>

      <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
        <Segmented<StatusFilter> options={filterOptions} value={filter} onChange={setFilter} />
        <Input.Search
          allowClear
          placeholder="Поиск по названию"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{ maxWidth: 280 }}
        />
      </div>

      <Table<Task>
        rowKey="id"
        columns={columns}
        dataSource={tasks}
        loading={isLoading}
        pagination={false}
        locale={{ emptyText: <Empty description="Задач нет" /> }}
      />

      <CreateTaskModal open={isModalOpen} onClose={() => setIsModalOpen(false)} onSubmit={handleCreate} />
    </div>
  )
}

export function AntdVariant() {
  return (
    <ConfigProvider locale={ruRU} theme={{ token: { colorPrimary: '#0f766e', borderRadius: 8 } }}>
      <App>
        <TasksPage />
      </App>
    </ConfigProvider>
  )
}
