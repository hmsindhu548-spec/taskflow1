import { useState } from 'react'
import { Link } from 'react-router-dom'
import Icon from '../components/Icon.jsx'
import StatCard from '../components/StatCard.jsx'
import TaskCard from '../components/TaskCard.jsx'
import useTasks from '../context/useTasks.js'
import { isTaskOverdue } from '../services/taskDates.js'
import useAuth from '../context/useAuth.js'

function DashboardPage() {
  const { tasks, deleteTask, loading, error } = useTasks()
  const { user } = useAuth()
  const [today] = useState(() => {
    const date = new Date()
    date.setHours(0, 0, 0, 0)
    return date
  })
  const completed = tasks.filter((task) => task.status === 'Completed').length
  const inProgress = tasks.filter((task) => task.status === 'In Progress').length
  const overdue = tasks.filter((task) => isTaskOverdue(task, today)).length
  const progress = tasks.length ? Math.round((completed / tasks.length) * 100) : 0
  const visibleTasks = tasks.slice(0, 4)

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
          <span className="eyebrow">Today, your workspace</span>
          <h1>Good to see you, {user.name.split(/\s+/)[0]} <span aria-hidden="true">✦</span></h1>
          <p>Here’s a quick look at what you’re working on today.</p>
        </div>
        <Link className="button" to="/tasks/new"><Icon name="plus" /> New task</Link>
      </div>

      <section className="stats-grid" aria-label="Task statistics">
        <StatCard label="Total tasks" value={tasks.length} note="Across your workspace" icon="checklist" />
        <StatCard label="In progress" value={inProgress} note="Keep up the momentum" icon="activity" color="blue" />
        <StatCard label="Completed" value={completed} note={`${progress}% of all tasks`} icon="check" color="green" />
        <StatCard label="Overdue" value={overdue} note="Needs your attention" icon="clock" color="amber" />
      </section>

      <div className="dashboard-grid">
        <section className="panel">
          <div className="panel-heading">
            <div>
              <h2>Recent tasks</h2>
              <p>Your latest tasks at a glance</p>
            </div>
            <Link className="text-link" to="/tasks">View all</Link>
          </div>
          <div className="task-list">
            {visibleTasks.length
              ? visibleTasks.map((task) => <TaskCard key={task.id} task={task} onDelete={handleDelete} />)
              : <div className="empty-state">No tasks yet. Create your first task to get started.</div>}
          </div>
        </section>

        <aside className="panel">
          <div className="panel-heading">
            <div>
              <h2>Task overview</h2>
              <p>How your tasks are moving</p>
            </div>
          </div>
          <div className="progress-list">
            {[
              { label: 'Completed', count: completed, color: 'green' },
              { label: 'In progress', count: inProgress, color: 'blue' },
              { label: 'Pending', count: tasks.filter((task) => task.status === 'Pending').length, color: 'amber' },
            ].map((item) => {
              const percent = tasks.length ? Math.round((item.count / tasks.length) * 100) : 0
              return (
                <div key={item.label}>
                  <div className="progress-label"><span>{item.label}</span><strong>{item.count}</strong></div>
                  <div className="progress-track" role="progressbar" aria-label={`${item.label} tasks`} aria-valuenow={percent} aria-valuemin="0" aria-valuemax="100">
                    <div className={`progress-fill ${item.color}`} style={{ width: `${percent}%` }} />
                  </div>
                </div>
              )
            })}
          </div>
          <div className="tip-box">
            <strong><Icon name="sparkle" /> A little focus goes a long way</strong>
            <p>Pick one high-priority task and give it your attention before moving on.</p>
          </div>
        </aside>
      </div>
    </>
  )
}

export default DashboardPage
