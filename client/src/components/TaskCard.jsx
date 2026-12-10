import { useState } from 'react'
import { Link } from 'react-router-dom'
import Icon from './Icon.jsx'
import { isTaskOverdue } from '../services/taskDates.js'

function TaskCard({ task, onDelete }) {
  const [today] = useState(() => {
    const date = new Date()
    date.setHours(0, 0, 0, 0)
    return date
  })
  const dueDate = new Date(`${task.dueDate}T00:00:00`)
  const overdue = isTaskOverdue(task, today)
  const statusClass = task.status.toLowerCase().replaceAll(' ', '-')
  const priorityClass = task.priority.toLowerCase()

  return (
    <article className="task-card">
      <div className="task-card-top">
        <h3 className="task-title">{task.title}</h3>
        <div className="task-actions">
          <Link
            className="icon-button"
            to={`/tasks/${task.id}/edit`}
            aria-label={`Edit ${task.title}`}
            title="Edit task"
          >
            <Icon name="edit" />
          </Link>
          <button
            className="icon-button delete"
            type="button"
            onClick={() => onDelete(task.id)}
            aria-label={`Delete ${task.title}`}
            title="Delete task"
          >
            <Icon name="trash" />
          </button>
        </div>
      </div>
      <p className="task-description">{task.description || 'No description added.'}</p>
      <div className="task-card-bottom">
        <div className="task-badges">
          <span className={`badge status-${statusClass}`}>{task.status}</span>
          <span className={`badge priority-${priorityClass}`}>{task.priority}</span>
        </div>
        <span className={`task-meta${overdue ? ' overdue' : ''}`}>
          <Icon name="calendar" />
          {overdue ? 'Overdue · ' : ''}
          {dueDate.toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}
        </span>
      </div>
    </article>
  )
}

export default TaskCard
