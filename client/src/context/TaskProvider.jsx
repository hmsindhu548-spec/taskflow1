import { useEffect, useState } from 'react'
import TaskContext from './TaskContext.js'
import { apiRequest } from '../services/api.js'
import useAuth from './useAuth.js'

function normalizeTask(task) {
  return {
    ...task,
    id: task._id || task.id,
    dueDate: task.dueDate ? new Date(task.dueDate).toISOString().slice(0, 10) : '',
  }
}

function TaskProvider({ children }) {
  const [tasks, setTasks] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const { user } = useAuth()

  useEffect(() => {
    if (!user) {
      return
    }
    apiRequest('/tasks')
      .then(({ tasks: storedTasks }) => setTasks(storedTasks.map(normalizeTask)))
      .catch((requestError) => setError(requestError.message))
      .finally(() => setLoading(false))
  }, [user])

  async function addTask(task) {
    const { task: created } = await apiRequest('/tasks', {
      method: 'POST',
      body: JSON.stringify(task),
    })
    const normalized = normalizeTask(created)
    setTasks((current) => [normalized, ...current])
  }

  async function updateTask(id, changes) {
    const { task: updated } = await apiRequest(`/tasks/${id}`, {
      method: 'PATCH',
      body: JSON.stringify(changes),
    })
    const normalized = normalizeTask(updated)
    setTasks((current) => current.map((task) => task.id === id ? normalized : task))
  }

  async function deleteTask(id) {
    await apiRequest(`/tasks/${id}`, { method: 'DELETE' })
    setTasks((current) => current.filter((task) => task.id !== id))
  }

  return (
    <TaskContext.Provider value={{ tasks, loading, error, addTask, updateTask, deleteTask }}>
      {children}
    </TaskContext.Provider>
  )
}

export default TaskProvider
