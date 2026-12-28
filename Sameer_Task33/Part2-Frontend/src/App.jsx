import useTasks from './hooks/useTasks'
import TaskForm from './components/TaskForm'
import TaskFilters from './components/TaskFilters'
import TaskList from './components/TaskList'
import Loader from './components/Loader'
import ErrorBanner from './components/ErrorBanner'

function App() {
  const todo = useTasks()

  const isFiltered = todo.filter !== 'all' || todo.search.trim() !== ''

  return (
    <div className="app">
      <header className="app-header">
        <h1>To-Do List</h1>
        <p>Plan your day, one task at a time</p>
      </header>

      <main className="card">
        <TaskForm onAdd={todo.addTask} adding={todo.adding} />

        <TaskFilters
          search={todo.search}
          onSearchChange={todo.setSearch}
          filter={todo.filter}
          onFilterChange={todo.setFilter}
          onClearCompleted={todo.clearCompleted}
        />

        {/* error of an action (add, edit, delete...) */}
        {todo.actionError && (
          <ErrorBanner message={todo.actionError} onClose={todo.clearActionError} />
        )}

        {/* loading, error or the list */}
        {todo.loading ? (
          <Loader />
        ) : todo.error ? (
          <ErrorBanner message={todo.error} onRetry={todo.reload} />
        ) : (
          <>
            <TaskList
              tasks={todo.tasks}
              pendingIds={todo.pendingIds}
              isFiltered={isFiltered}
              onToggle={todo.toggleTask}
              onEdit={todo.editTask}
              onDelete={todo.removeTask}
            />
            <p className="summary">
              {todo.tasks.length} {todo.tasks.length === 1 ? 'task' : 'tasks'} shown
            </p>
          </>
        )}
      </main>
    </div>
  )
}

export default App
