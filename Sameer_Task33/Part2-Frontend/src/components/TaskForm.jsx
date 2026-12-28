import { useState } from 'react'

// form to add a new task
function TaskForm({ onAdd, adding }) {
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [formError, setFormError] = useState('')

  async function handleSubmit(e) {
    e.preventDefault()

    if (title.trim() === '') {
      setFormError('Please enter a title for the task.')
      return
    }
    setFormError('')

    const added = await onAdd(title.trim(), description.trim())
    if (added) {
      setTitle('')
      setDescription('')
    }
  }

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="What needs to be done?"
        value={title}
        maxLength={100}
        onChange={(e) => { setTitle(e.target.value); setFormError('') }}
        aria-label="Task title"
      />
      <input
        type="text"
        placeholder="Description (optional)"
        value={description}
        maxLength={500}
        onChange={(e) => setDescription(e.target.value)}
        aria-label="Task description"
      />
      <button type="submit" className="btn btn-primary" disabled={adding}>
        {adding ? 'Adding...' : 'Add Task'}
      </button>
      {formError && <p className="form-error">{formError}</p>}
    </form>
  )
}

export default TaskForm
