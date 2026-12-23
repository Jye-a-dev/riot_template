import { httpClient } from '@/lib/http-client'
import type { ApiResponse, PaginatedResponse } from '@/types/api'
import type { CreateTaskInput, TaskItem } from '../types/task.types'

export async function fetchTasks(
  signal?: AbortSignal,
): Promise<PaginatedResponse<TaskItem>> {
  return httpClient.get<PaginatedResponse<TaskItem>>('/tasks', {
    params: { page: 1, pageSize: 20 },
    signal,
  })
}

export async function createTaskRemote(
  payload: CreateTaskInput,
): Promise<ApiResponse<TaskItem>> {
  return httpClient.post<ApiResponse<TaskItem>>('/tasks', payload)
}
