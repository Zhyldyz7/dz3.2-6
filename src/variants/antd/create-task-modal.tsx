import { Form, Input, Modal, Select } from 'antd'
import { useState } from 'react'
import { DESCRIPTION_MAX, PRIORITY_LABEL, TITLE_MAX, TITLE_MIN } from '@/shared/constants'
import type { TaskFormValues, TaskPriority } from '@/shared/types'

interface CreateTaskModalProps {
  open: boolean
  onClose: () => void
  onSubmit: (values: TaskFormValues) => Promise<void>
}

const priorityOptions = (Object.keys(PRIORITY_LABEL) as TaskPriority[]).map((value) => ({
  value,
  label: PRIORITY_LABEL[value],
}))

export function CreateTaskModal({ open, onClose, onSubmit }: CreateTaskModalProps) {
  const [form] = Form.useForm<TaskFormValues>()
  const [submitting, setSubmitting] = useState(false)

  const handleOk = async () => {
    const values = await form.validateFields().catch(() => null)
    if (!values) return
    setSubmitting(true)
    try {
      await onSubmit(values)
      form.resetFields()
      onClose()
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <Modal
      title="Новая задача"
      open={open}
      okText="Создать"
      cancelText="Отмена"
      confirmLoading={submitting}
      onOk={handleOk}
      onCancel={onClose}
      destroyOnHidden
    >
      <Form<TaskFormValues>
        form={form}
        layout="vertical"
        initialValues={{ priority: 'medium' }}
        preserve={false}
        onFinish={handleOk}
      >
        <Form.Item<TaskFormValues>
          label="Название"
          name="title"
          rules={[
            { required: true, whitespace: true, message: 'Введите название' },
            { min: TITLE_MIN, message: `Минимум ${TITLE_MIN} символа` },
            { max: TITLE_MAX, message: `Максимум ${TITLE_MAX} символов` },
          ]}
        >
          <Input placeholder="Например, сверстать форму" autoFocus />
        </Form.Item>

        <Form.Item<TaskFormValues> label="Приоритет" name="priority" rules={[{ required: true, message: 'Выберите приоритет' }]}>
          <Select<TaskPriority> options={priorityOptions} />
        </Form.Item>

        <Form.Item<TaskFormValues>
          label="Описание"
          name="description"
          rules={[{ max: DESCRIPTION_MAX, message: `Максимум ${DESCRIPTION_MAX} символов` }]}
        >
          <Input.TextArea rows={3} showCount maxLength={DESCRIPTION_MAX} placeholder="Необязательно" />
        </Form.Item>
      </Form>
    </Modal>
  )
}
