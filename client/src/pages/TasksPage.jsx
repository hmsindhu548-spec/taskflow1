import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import Icon from '../components/Icon.jsx'
import TaskCard from '../components/TaskCard.jsx'
import useTasks from '../context/useTasks.js'

function TasksPage() {
  const { tasks, deleteTask, loading, error } = useTasks()
  const [query, setQuery] = useState('')
  const [statusFilter, setStatusFilter] = useState('All statuses')
  const [priorityFilter, setPriorityFilter] = useState('All priorities')

  const filteredTasks = useMemo(() => tasks.filter((task) => {
    const matchesTitle = task.title.toLowerCase().includes(query.trim().toLowerCase())
    const matchesStatus = statusFilter === 'All statuses' || task.status === statusFilter
    const matchesPriority = priorityFilter === 'All priorities' || task.priority === priorityFilter
    return matchesTitle && matchesStatus && matchesPriority
  }), [tasks, query, statusFilter, priorityFilter])

  function handleDelete(id) {
    if (window.confirm('Delete this task?')) {
      deleteTask(id).catch((requestError) => window.alert(requestError.message))
    }
  }

  return (
    <>
      {loading && <div className="empty-state">Loading tasks...</div>}
      {error && <div className="auth-message" role="alert">{error}</div>}
      <div className="page-heading">
        <div>
          <span className="eyebrow">Stay on top of it</span>
          <h1>My tasks</h1>
          <p>Search, filter, and organize everything on your list.</p>
        </div>
        <Link className="button" to="/tasks/new"><Icon name="plus" /> Add task</Link>
      </div>

      <div className="toolbar">
        <label className="search-field">
          <Icon name="search" />
          <input
            aria-label="Search tasks by title"
            className="field"
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search task titles..."
            type="search"
            value={query}
          />
        </label>
        <select
          aria-label="Filter by status"
          className="select-field"
          onChange={(event) => setStatusFilter(event.target.value)}
          value={statusFilter}
        >
          <option>All statuses</option>
          <option>Pending</option>
          <option>In Progress</option>
          <option>Completed</option>
        </select>
        <select
          aria-label="Filter by priority"
          className="select-field"
          onChange={(event) => setPriorityFilter(event.target.value)}
          value={priorityFilter}
        >
          <option>All priorities</option>
          <option>High</option>
          <option>Medium</option>
          <option>Low</option>
        </select>
      </div>

      <section className="task-list" aria-label="Task results">
        {filteredTasks.length
          ? filteredTasks.map((task) => <TaskCard key={task.id} task={task} onDelete={handleDelete} />)
          : <div className="empty-state">No tasks match those filters. Try changing your search or filters.</div>}
      </section>
      <p className="stat-note" style={{ marginTop: 16 }}>
        Showing {filteredTasks.length} of {tasks.length} tasks
      </p>
    </>
  )
}

export default TasksPage
