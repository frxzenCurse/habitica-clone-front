import type { TaskTypes } from "../model"

export interface ApiError {
  status: number | undefined,
  message: string | undefined,
  timestamp: string | undefined
}

export interface TokenResponse {
  accessToken: string
}

export interface ReorderRequest {
  type: TaskTypes,
  taskIds: number[],
}