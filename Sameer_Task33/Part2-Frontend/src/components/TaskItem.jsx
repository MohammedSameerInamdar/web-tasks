import { useState } from 'react'

// one task in the list (normal view and edit view)
function TaskItem({ task, pending, onToggle, onEdit, onDelete }) {
  const [editing, setEditing] = useState(false)
  const [title, setTitle] = useState(task.title)
  const [description, setDescription] = useState(task.description)
  const [editError, setEditError] = useState('')

  function startEditing() {
    setTitle(task.title)
    setDescription(task.description)
    setEditError('')
    setEditing(true)
  }

  async function handleSave(e) {
    e.preventDefault()

    if (title.trim() === '') {
      setEditError('The title can not be empty.')
      return
    }

    const saved = await onEdit(task, title.trim(), description.trim())
    if (saved) setEditing(false)
  }

  const created = new Date(task.createdAt).toLocaleString('en-IN', {
    day: 'numeric',
    month: 'short',
    hour: '2-digit',
    minute: '2-digit',
  })

  // edit view
  if (editing) {
    return (
      <li className="task-item editing">
        <form className="edit-form" onSubmit={handleSave}>
          <input
            type="text"
            value={title}
            maxLength={100}
            onChange={(e) => { setTitle(e.target.value); setEditError('') }}
            aria-label="Edit title"
            autoFocus
          />
          <input
            type="text"
            value={description}
            maxLength={500}
            placeholder="Description (optional)"
            onChange={(e) => setDescription(e.target.value)}
            aria-label="Edit description"
          />
          {editError && <p className="form-error">{editError}</p>}
          <div className="edit-buttons">
            <button type="submit" className="btn btn-primary" disabled={pending}>
              {pending ? 'Saving...' : 'Save'}
            </button>
            <button type="button" className="btn btn-outline" onClick={() => setEditing(false)} disabled={pending}>
              Cancel
            </button>
          </div>
        </form>
      </li>
    )
  }

  // normal view
  return (
    <li className={task.completed ? 'task-item done' : 'task-item'}>
      <input
        type="checkbox"
        className="task-check"
        checked={task.completed}
        disabled={pending}
        onChange={() => onToggle(task)}
        aria-label={'Mark "' + task.title + '" as ' + (task.completed ? 'not done' : 'done')}
      />

      <div className="task-text">
        <p className="task-title">{task.title}</p>
        {task.description && <p className="task-description">{task.description}</p>}
        <p className="task-date">Added {created}</p>
      </div>

      <div className="task-buttons">
        <button className="icon-btn" onClick={startEditing} disabled={pending}>Edit</button>
        <button className="icon-btn danger" onClick={() => onDelete(task)} disabled={pending}>Delete</button>
      </div>
    </li>
  )
}

export default TaskItem
