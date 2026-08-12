import { useState, type FormEvent } from 'react'
import { client, TASK_DEFAULTS } from '../data/client'
import './AddTaskForm.css'

const PRIORITIES = ['LOW', 'MEDIUM', 'HIGH'] as const
type Priority = (typeof PRIORITIES)[number]

function AddTaskForm() {
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [dueDate, setDueDate] = useState('')
  const [priority, setPriority] = useState<Priority>(TASK_DEFAULTS.priority)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const resetForm = () => {
    setTitle('')
    setDescription('')
    setDueDate('')
    setPriority(TASK_DEFAULTS.priority)
  }

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    if (!title.trim() || saving) return

    setSaving(true)
    setError(null)
    try {
      const { errors } = await client.models.Task.create({
        title: title.trim(),
        description: description.trim() || undefined,
        dueDate: dueDate || undefined,
        priority,
        status: TASK_DEFAULTS.status,
      })
      if (errors?.length) {
        setError('Could not save the task. Please try again.')
        return
      }
      resetForm()
    } catch {
      setError('Could not save the task. Please try again.')
    } finally {
      setSaving(false)
    }
  }

  return (
    <form className="add-task" onSubmit={handleSubmit}>
      <h2 className="add-task__heading">Add task</h2>

      <label className="add-task__field">
        <span>Title *</span>
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="What needs doing?"
          required
        />
      </label>

      <label className="add-task__field">
        <span>Description</span>
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Add more detail (optional)"
          rows={2}
        />
      </label>

      <div className="add-task__row">
        <label className="add-task__field">
          <span>Due date</span>
          <input
            type="date"
            value={dueDate}
            onChange={(e) => setDueDate(e.target.value)}
          />
        </label>

        <label className="add-task__field">
          <span>Priority</span>
          <select
            value={priority}
            onChange={(e) => setPriority(e.target.value as Priority)}
          >
            <option value="LOW">Low</option>
            <option value="MEDIUM">Medium</option>
            <option value="HIGH">High</option>
          </select>
        </label>
      </div>

      {error && <p className="add-task__error">{error}</p>}

      <button type="submit" className="add-task__submit" disabled={saving || !title.trim()}>
        {saving ? 'Saving…' : 'Add task'}
      </button>
    </form>
  )
}

export default AddTaskForm
