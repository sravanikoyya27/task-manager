import { generateClient } from 'aws-amplify/data'
import type { Schema } from '../../amplify/data/resource'

/**
 * Typed data client for the Task model.
 *
 * `Schema` is inferred from the backend definition in amplify/data/resource.ts,
 * so `client.models.Task.create / list / update / delete` are all fully typed —
 * field names and types are checked at compile time.
 *
 * Amplify.configure(outputs) must have already run (it does in main.tsx) before
 * any call on this client.
 */
export const client = generateClient<Schema>()

/** A single Task record as returned by the client. */
export type Task = Schema['Task']['type']

/**
 * Schema-level defaults for enum fields.
 *
 * Amplify Gen 2's `a.enum()` does not support a `.default()`, so the requested
 * defaults (priority MEDIUM, status OPEN) are applied here at the client layer.
 * Spread these when creating a Task, letting explicit values override:
 *
 *   client.models.Task.create({ title, ...TASK_DEFAULTS, ...overrides })
 */
export const TASK_DEFAULTS = {
  priority: 'MEDIUM',
  status: 'OPEN',
} as const satisfies Partial<Pick<Task, 'priority' | 'status'>>

/**
 * Mark a task complete: set status COMPLETED and stamp completedAt with now.
 * The real-time observeQuery subscription reflects the change automatically.
 */
export function completeTask(id: string) {
  return client.models.Task.update({
    id,
    status: 'COMPLETED',
    completedAt: new Date().toISOString(),
  })
}

/** Reopen a completed task: set status back to OPEN and clear completedAt. */
export function reopenTask(id: string) {
  return client.models.Task.update({
    id,
    status: 'OPEN',
    completedAt: null,
  })
}

/** Permanently delete a task. */
export function deleteTask(id: string) {
  return client.models.Task.delete({ id })
}
