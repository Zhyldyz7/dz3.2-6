import { zodResolver } from '@hookform/resolvers/zod'
import { Loader2, Plus } from 'lucide-react'
import { useState } from 'react'
import { Controller, useForm, useWatch } from 'react-hook-form'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Textarea } from '@/components/ui/textarea'
import { DESCRIPTION_MAX, PRIORITY_LABEL } from '@/shared/constants'
import type { TaskFormValues, TaskPriority } from '@/shared/types'
import { taskSchema } from './task-schema'

interface CreateTaskDialogProps {
  onSubmit: (values: TaskFormValues) => Promise<void>
}

const priorities = Object.keys(PRIORITY_LABEL) as TaskPriority[]

const isTaskPriority = (value: string): value is TaskPriority =>
  (priorities as string[]).includes(value)

const defaultValues: TaskFormValues = { title: '', priority: 'medium', description: '' }

export function CreateTaskDialog({ onSubmit }: CreateTaskDialogProps) {
  const [open, setOpen] = useState(false)
  const {
    register,
    control,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<TaskFormValues>({
    resolver: zodResolver(taskSchema),
    defaultValues,
  })

  const description = useWatch({ control, name: 'description' })
  const descriptionLength = description?.length ?? 0

  const handleOpenChange = (next: boolean) => {
    setOpen(next)
    if (!next) reset(defaultValues)
  }

  const submit = handleSubmit(async (values) => {
    await onSubmit(values)
    handleOpenChange(false)
  })

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogTrigger asChild>
        <Button>
          <Plus />
          Новая задача
        </Button>
      </DialogTrigger>

      <DialogContent>
        <DialogHeader>
          <DialogTitle>Новая задача</DialogTitle>
          <DialogDescription>Заполните поля и нажмите «Создать».</DialogDescription>
        </DialogHeader>

        <form id="create-task" onSubmit={submit} className="grid gap-4" noValidate>
          <div className="grid gap-2">
            <Label htmlFor="title">Название</Label>
            <Input
              id="title"
              placeholder="Например, сверстать форму"
              autoFocus
              aria-invalid={!!errors.title}
              {...register('title')}
            />
            {errors.title && <p className="text-destructive text-sm">{errors.title.message}</p>}
          </div>

          <div className="grid gap-2">
            <Label htmlFor="priority">Приоритет</Label>
            <Controller
              control={control}
              name="priority"
              render={({ field }) => (
                <Select value={field.value} onValueChange={(value) => {
                    if (isTaskPriority(value)) field.onChange(value)
                  }}>
                  <SelectTrigger id="priority" className="w-full" aria-invalid={!!errors.priority}>
                    <SelectValue placeholder="Выберите приоритет" />
                  </SelectTrigger>
                  <SelectContent>
                    {priorities.map((p) => (
                      <SelectItem key={p} value={p}>
                        {PRIORITY_LABEL[p]}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              )}
            />
            {errors.priority && <p className="text-destructive text-sm">{errors.priority.message}</p>}
          </div>

          <div className="grid gap-2">
            <Label htmlFor="description">Описание</Label>
            <Textarea
              id="description"
              rows={3}
              placeholder="Необязательно"
              aria-invalid={!!errors.description}
              {...register('description')}
            />
            <div className="flex justify-between text-sm">
              <span className="text-destructive">{errors.description?.message}</span>
              <span className="text-muted-foreground">
                {descriptionLength} / {DESCRIPTION_MAX}
              </span>
            </div>
          </div>
        </form>

        <DialogFooter>
          <DialogClose asChild>
            <Button variant="outline">Отмена</Button>
          </DialogClose>
          <Button type="submit" form="create-task" disabled={isSubmitting}>
            {isSubmitting && <Loader2 className="animate-spin" />}
            Создать
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
