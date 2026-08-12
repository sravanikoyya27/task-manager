import { useEffect, useMemo, useState } from 'react'
import { client, type Task } from '../data/client'
import TaskRow from './TaskRow'
import './TaskList.css'

/**
 * Sort OPEN tasks by due date, soonest first.
 * Tasks without a due date sort last.
 */
function byDueDate(a: Task, b: Task): number {
  if (!a.dueDate && !b.dueDate) return 0
  if (!a.dueDate) return 1
  if (!b.dueDate) return -1
  return a.dueDate.localeCompare(b.dueDate)
}

function TaskList() {
  const [tasks, setTasks] = useState<Task[]>([])
  const [loading, setLoading] = useState(true)
  const [showCompleted, setShowCompleted] = useState(false)

  useEffect(() => {
    // Real-time subscription: emits the current result set on any change
    // (create/update/delete), already scoped to the signed-in owner.
    const sub = client.models.Task.observeQuery().subscribe({
      next: ({ items }) => {
        setTasks([...items])
        setLoading(false)
      },
      error: () => setLoading(false),
    })
    return () => sub.unsubscribe()
  }, [])

  const openTasks = useMemo(
    () => tasks.filter((t) => (t.status ?? 'OPEN') === 'OPEN').sort(byDueDate),
    [tasks],
  )
  const completedTasks = useMemo(
    () => tasks.filter((t) => t.status === 'COMPLETED'),
    [tasks],
  )

  if (loading) {
    return <p className="task-list__status">Loading tasks…</p>
  }

  return (
    <div className="task-list">
      <section>
        <h2 className="task-list__heading">Tasks</h2>
        {openTasks.length === 0 ? (
          <p className="task-list__empty">No tasks yet — add your first one!</p>
        ) : (
          <ul className="task-list__items">
            {openTasks.map((task) => (
              <TaskRow key={task.id} task={task} />
            ))}
          </ul>
        )}
      </section>

      {completedTasks.length > 0 && (
        <section className="task-list__completed">
          <button
            type="button"
            className="task-list__toggle"
            aria-expanded={showCompleted}
            onClick={() => setShowCompleted((v) => !v)}
          >
            <span className="task-list__toggle-caret">{showCompleted ? '▾' : '▸'}</span>
            Completed ({completedTasks.length})
          </button>
          {showCompleted && (
            <ul className="task-list__items">
              {completedTasks.map((task) => (
                <TaskRow key={task.id} task={task} />
              ))}
            </ul>
          )}
        </section>
      )}
    </div>
  )
}

export default TaskList
