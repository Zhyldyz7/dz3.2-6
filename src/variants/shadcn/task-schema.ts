import { z } from 'zod'
import { DESCRIPTION_MAX, TITLE_MAX, TITLE_MIN } from '@/shared/constants'
import type { TaskFormValues } from '@/shared/types'

export const taskSchema = z.object({
  title: z
    .string()
    .trim()
    .min(1, 'Введите название')
    .min(TITLE_MIN, `Минимум ${TITLE_MIN} символа`)
    .max(TITLE_MAX, `Максимум ${TITLE_MAX} символов`),
  priority: z.enum(['low', 'medium', 'high'], { error: 'Выберите приоритет' }),
  description: z.string().max(DESCRIPTION_MAX, `Максимум ${DESCRIPTION_MAX} символов`).optional(),
}) satisfies z.ZodType<TaskFormValues>
