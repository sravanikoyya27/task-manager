import { useState } from 'react'
import { completeTask, reopenTask, deleteTask, type Task } from '../data/client'

const PRIORITY_LABELS: Record<string, string> = {
  LOW: 'Low',
  MEDIUM: 'Medium',
  HIGH: 'High',
}

/** Whole days between today and a YYYY-MM-DD date (positive = future). */
function daysUntil(dueDate: string): number {
  const [year, month, day] = dueDate.split('-').map(Number)
  const due = new Date(year, month - 1, day)
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  due.setHours(0, 0, 0, 0)
  return Math.round((due.getTime() - today.getTime()) / 86_400_000)
}

interface DueInfo {
  label: string
  overdue: boolean
}

/**
 * Human-friendly due-date label. "Overdue" only applies to open tasks —
 * a completed task in the past just shows its date, not an overdue warning.
 */
function formatDue(dueDate: string | null | undefined, isCompleted: boolean): DueInfo {
  if (!dueDate) return { label: 'No due date', overdue: false }
  const diff = daysUntil(dueDate)

  if (diff === 0) return { label: 'Due today', overdue: false }
  if (diff === 1) return { label: 'Due tomorrow', overdue: false }
  if (diff > 1) return { label: `Due in ${diff} days`, overdue: false }

  // Past due
  if (isCompleted) {
    const [year, month, day] = dueDate.split('-').map(Number)
    return {
      label: new Date(year, month - 1, day).toLocaleDateString(undefined, {
        month: 'short',
        day: 'numeric',
      }),
      overdue: false,
    }
  }
  const overdueBy = Math.abs(diff)
  return {
    label: `Overdue by ${overdueBy} ${overdueBy === 1 ? 'day' : 'days'}`,
    overdue: true,
  }
}

function TaskRow({ task }: { task: Task }) {
  const [busy, setBusy] = useState(false)
  const priority = task.priority ?? 'MEDIUM'
  const isCompleted = task.status === 'COMPLETED'
  const due = formatDue(task.dueDate, isCompleted)

  const run = async (action: () => Promise<unknown>) => {
    if (busy) return
    setBusy(true)
    try {
      await action()
    } finally {
      setBusy(false)
    }
  }

  const handleDelete = () => {
    if (window.confirm(`Delete "${task.title}"? This can't be undone.`)) {
      run(() => deleteTask(task.id))
    }
  }

  return (
    <li className={`task-row${isCompleted ? ' task-row--completed' : ''}`}>
      <input
        type="checkbox"
        className="task-row__check"
        checked={isCompleted}
        disabled={busy}
        aria-label={isCompleted ? 'Reopen task' : 'Mark task complete'}
        onChange={() => run(() => (isCompleted ? reopenTask(task.id) : completeTask(task.id)))}
      />
      <span
        className={`task-row__dot task-row__dot--${priority.toLowerCase()}`}
        title={`${PRIORITY_LABELS[priority] ?? priority} priority`}
        aria-label={`${PRIORITY_LABELS[priority] ?? priority} priority`}
        role="img"
      />
      <div className="task-row__main">
        <span className="task-row__title">{task.title}</span>
        <span className={`task-row__due${due.overdue ? ' task-row__due--overdue' : ''}`}>
          {due.label}
        </span>
      </div>
      <div className="task-row__actions">
        {isCompleted && (
          <button
            type="button"
            className="task-row__action"
            disabled={busy}
            onClick={() => run(() => reopenTask(task.id))}
          >
            Reopen
          </button>
        )}
        <button
          type="button"
          className="task-row__action task-row__action--delete"
          disabled={busy}
          onClick={handleDelete}
        >
          Delete
        </button>
      </div>
    </li>
  )
}

export default TaskRow
