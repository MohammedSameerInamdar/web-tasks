import axios from 'axios'

// the backend address comes from the VITE_API_URL variable (see .env.example)
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
  // free hosting servers can take up to a minute to wake up
  timeout: 60000,
})

// ----- the API calls of the To-Do app -----

// GET /tasks?completed=...&search=...
export function getTasks(params, signal) {
  return api.get('/tasks', { params, signal }).then((res) => res.data)
}

// POST /tasks
export function createTask(data) {
  return api.post('/tasks', data).then((res) => res.data)
}

// PUT /tasks/:id  (replace title, description and status)
export function updateTask(id, data) {
  return api.put('/tasks/' + id, data).then((res) => res.data)
}

// PATCH /tasks/:id  (change only some fields, like completed)
export function patchTask(id, data) {
  return api.patch('/tasks/' + id, data).then((res) => res.data)
}

// DELETE /tasks/:id
export function deleteTask(id) {
  return api.delete('/tasks/' + id).then((res) => res.data)
}

// DELETE /tasks?completed=true
export function deleteCompletedTasks() {
  return api.delete('/tasks', { params: { completed: true } }).then((res) => res.data)
}

// turns an axios error into a message that can be shown to the user
export function getErrorMessage(error) {
  if (error.response) {
    // the server answered with an error (400, 404, 500...)
    const data = error.response.data
    if (data && data.message) {
      const details = data.details ? ' (' + data.details.join(', ') + ')' : ''
      return data.message + details
    }
    return 'The server returned an error (' + error.response.status + ').'
  }

  if (error.code === 'ECONNABORTED') {
    return 'The server took too long to answer. Please try again.'
  }

  // no answer at all
  return 'Cannot reach the server. Check your internet connection and try again.'
}
