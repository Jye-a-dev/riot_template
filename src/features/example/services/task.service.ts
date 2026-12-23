import { createTaskRemote, fetchTasks } from '../api/task.api'
import { createTaskSchema } from '../schemas/task.schema'
import type {
  CreateTaskInput,
  TaskFilter,
  TaskItem,
  TaskPriority,
  TaskStats,
} from '../types/task.types'

export type TaskValidationResult =
  { ok: true; task: TaskItem } | { ok: false; error: string }

const INITIAL_DEMO_TASKS: TaskItem[] = [
  {
    id: 'task-1',
    title: 'Validate VITE_* env vars with Zod fail-fast at boot',
    priority: 'high',
    completed: true,
    createdAt: '2026-01-01T00:00:00.000Z',
  },
  {
    id: 'task-2',
    title: 'Build modular Riot v10 SFCs with if / each / is directives',
    priority: 'medium',
    completed: false,
    createdAt: '2026-01-01T00:05:00.000Z',
  },
  {
    id: 'task-3',
    title: 'Enforce ESLint Flat Config + Prettier + Commitlint gates',
    priority: 'low',
    completed: false,
    createdAt: '2026-01-01T00:10:00.000Z',
  },
]

export function getInitialDemoTasks(): TaskItem[] {
  return INITIAL_DEMO_TASKS.map((task) => ({ ...task }))
}

export function createValidatedTask(rawInput: {
  title: string
  priority: string
}): TaskValidationResult {
  const parsed = createTaskSchema.safeParse(rawInput)

  if (!parsed.success) {
    return {
      ok: false,
      error: parsed.error.issues[0]?.message ?? 'Invalid task input',
    }
  }

  return {
    ok: true,
    task: {
      id: `task-${crypto.randomUUID().slice(0, 8)}`,
      title: parsed.data.title,
      priority: parsed.data.priority,
      completed: false,
      createdAt: new Date().toISOString(),
    },
  }
}

export function filterTasks(tasks: TaskItem[], filter: TaskFilter): TaskItem[] {
  if (filter === 'active') {
    return tasks.filter((task) => !task.completed)
  }
  if (filter === 'completed') {
    return tasks.filter((task) => task.completed)
  }
  return tasks
}

export function computeTaskStats(tasks: TaskItem[]): TaskStats {
  const completed = tasks.filter((task) => task.completed).length
  return {
    total: tasks.length,
    active: tasks.length - completed,
    completed,
  }
}

export function getPriorityBadgeVariant(
  priority: TaskPriority,
): 'danger' | 'warning' | 'info' {
  if (priority === 'high') return 'danger'
  if (priority === 'medium') return 'warning'
  return 'info'
}

export async function loadTasksWithFallback(): Promise<{
  tasks: TaskItem[]
  source: 'api' | 'local-demo'
}> {
  try {
    const response = await fetchTasks()
    return { tasks: response.items, source: 'api' }
  } catch {
    return { tasks: getInitialDemoTasks(), source: 'local-demo' }
  }
}

export async function submitTaskOptimistically(
  input: CreateTaskInput,
): Promise<TaskItem | null> {
  try {
    const response = await createTaskRemote(input)
    return response.data
  } catch {
    return null
  }
}
