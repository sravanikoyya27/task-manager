import type { Task } from '../data/client'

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
  const priority = task.priority ?? 'MEDIUM'
  return (
    <li className="task-row">
      <span className="task-row__title">{task.title}</span>
      <span className="task-row__due">{formatDueDate(task.dueDate)}</span>
      <span className={`task-row__priority task-row__priority--${priority.toLowerCase()}`}>
        {PRIORITY_LABELS[priority] ?? priority}
      </span>
    </li>
  )
}

export default TaskRow
