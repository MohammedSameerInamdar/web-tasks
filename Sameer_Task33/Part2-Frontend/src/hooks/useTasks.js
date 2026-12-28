import { useState, useEffect } from 'react'
import {
  getTasks,
  createTask,
  updateTask,
  patchTask,
  deleteTask,
  deleteCompletedTasks,
  getErrorMessage,
} from '../api/taskApi'

// custom hook: keeps the tasks, the filters and all the calls to the backend in one place
function useTasks() {
  const [tasks, setTasks] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('') // problem while loading the list
  const [actionError, setActionError] = useState('') // problem while adding / editing / deleting
  const [adding, setAdding] = useState(false)
  const [pendingIds, setPendingIds] = useState([]) // tasks that are waiting for the server

  const [filter, setFilter] = useState('all') // 'all' | 'active' | 'completed'
  const [search, setSearch] = useState('')
  const [debouncedSearch, setDebouncedSearch] = useState('')
  const [reloadKey, setReloadKey] = useState(0)

  // wait until the user stops typing before searching
  useEffect(() => {
    const timer = setTimeout(() => setDebouncedSearch(search.trim()), 300)
    return () => clearTimeout(timer)
  }, [search])

  // load the tasks from the backend when the filter or the search changes
  useEffect(() => {
    const controller = new AbortController()

    const params = {}
    if (filter === 'active') params.completed = false
    if (filter === 'completed') params.completed = true
    if (debouncedSearch) params.search = debouncedSearch

    setLoading(true)
    setError('')

    getTasks(params, controller.signal)
      .then((data) => {
        setTasks(data.tasks)
        setLoading(false)
      })
      .catch((err) => {
        // an old request that was cancelled on purpose is not an error
        if (err.code === 'ERR_CANCELED') return
        setError(getErrorMessage(err))
        setLoading(false)
      })

    // cancel the old request, so a slow old answer can not replace a newer one
    return () => controller.abort()
  }, [filter, debouncedSearch, reloadKey])

  // does this task belong in the list that is shown now?
  function belongsInView(task) {
    if (filter === 'active' && task.completed) return false
    if (filter === 'completed' && !task.completed) return false
    if (debouncedSearch && !task.title.toLowerCase().includes(debouncedSearch.toLowerCase())) return false
    return true
  }

  // puts a task that came back from the server into the list (or removes it if it no longer belongs)
  function applyTask(task) {
    setTasks((current) => {
      const without = current.filter((t) => t.id !== task.id)
      if (!belongsInView(task)) return without
      const exists = current.some((t) => t.id === task.id)
      return exists ? current.map((t) => (t.id === task.id ? task : t)) : [task, ...current]
    })
  }

  function startPending(id) {
    setPendingIds((ids) => [...ids, id])
  }

  function stopPending(id) {
    setPendingIds((ids) => ids.filter((x) => x !== id))
  }

  // ----- actions used by the components -----

  // returns true if the task was added (so the form can be cleared)
  async function addTask(title, description) {
    setAdding(true)
    setActionError('')
    try {
      const task = await createTask({ title, description })
      applyTask(task)
      return true
    } catch (err) {
      setActionError('Could not add the task: ' + getErrorMessage(err))
      return false
    } finally {
      setAdding(false)
    }
  }

  async function toggleTask(task) {
    startPending(task.id)
    setActionError('')
    try {
      const updated = await patchTask(task.id, { completed: !task.completed })
      applyTask(updated)
    } catch (err) {
      setActionError('Could not update the task: ' + getErrorMessage(err))
    } finally {
      stopPending(task.id)
    }
  }

  // returns true if the task was saved (so the edit form can be closed)
  async function editTask(task, title, description) {
    startPending(task.id)
    setActionError('')
    try {
      // PUT replaces the task, so the completed status is sent again
      const updated = await updateTask(task.id, { title, description, completed: task.completed })
      applyTask(updated)
      return true
    } catch (err) {
      setActionError('Could not save the changes: ' + getErrorMessage(err))
      return false
    } finally {
      stopPending(task.id)
    }
  }

  async function removeTask(task) {
    startPending(task.id)
    setActionError('')
    try {
      await deleteTask(task.id)
      setTasks((current) => current.filter((t) => t.id !== task.id))
    } catch (err) {
      setActionError('Could not delete the task: ' + getErrorMessage(err))
    } finally {
      stopPending(task.id)
    }
  }

  async function clearCompleted() {
    setActionError('')
    try {
      await deleteCompletedTasks()
      setTasks((current) => current.filter((t) => !t.completed))
    } catch (err) {
      setActionError('Could not clear the completed tasks: ' + getErrorMessage(err))
    }
  }

  function reload() {
    setReloadKey((key) => key + 1)
  }

  return {
    tasks,
    loading,
    error,
    actionError,
    adding,
    pendingIds,
    filter,
    search,
    setFilter,
    setSearch,
    addTask,
    toggleTask,
    editTask,
    removeTask,
    clearCompleted,
    reload,
    clearActionError: () => setActionError(''),
  }
}

export default useTasks
