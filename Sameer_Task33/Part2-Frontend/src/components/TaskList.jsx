import TaskItem from './TaskItem'

function TaskList({ tasks, pendingIds, isFiltered, onToggle, onEdit, onDelete }) {
  if (tasks.length === 0) {
    return (
      <div className="empty">
        {isFiltered ? 'No tasks match your search or filter.' : 'No tasks yet. Add your first task above!'}
      </div>
    )
  }

  return (
    <ul className="task-list">
      {tasks.map((task) => (
        <TaskItem
          key={task.id}
          task={task}
          pending={pendingIds.includes(task.id)}
          onToggle={onToggle}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </ul>
  )
}

export default TaskList
