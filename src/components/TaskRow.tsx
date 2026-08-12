import { useState } from 'react'
import { completeTask, reopenTask, deleteTask, type Task } from '../data/client'

const PRIORITY_LABELS: Record<string, string> = {
  LOW: 'Low',
  MEDIUM: 'Medium',
  HIGH: 'High',
}

function formatDueDate(dueDate?: string | null): string {
  if (!dueDate) return 'No due date'
  // dueDate is a YYYY-MM-DD string; parse as local date to avoid TZ shifts.
  const [year, month, day] = dueDate.split('-').map(Number)
  const d = new Date(year, month - 1, day)
  return d.toLocaleDateString(undefined, {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  })
}

function TaskRow({ task }: { task: Task }) {
  const [busy, setBusy] = useState(false)
  const priority = task.priority ?? 'MEDIUM'
  const isCompleted = task.status === 'COMPLETED'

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
      <span className="task-row__title">{task.title}</span>
      <span className="task-row__due">{formatDueDate(task.dueDate)}</span>
      <span className={`task-row__priority task-row__priority--${priority.toLowerCase()}`}>
        {PRIORITY_LABELS[priority] ?? priority}
      </span>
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
