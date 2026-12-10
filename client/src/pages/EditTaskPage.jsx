import { Navigate, useParams } from 'react-router-dom'
import TaskForm from '../components/TaskForm.jsx'
import useTasks from '../context/useTasks.js'

function EditTaskPage() {
  const { taskId } = useParams()
  const { tasks, updateTask } = useTasks()
  const task = tasks.find((item) => item.id === taskId)

  if (!task) {
    return <Navigate to="/tasks" replace />
  }

  return (
    <div className="form-layout">
      <TaskForm
        initialTask={task}
        onSave={(changes) => updateTask(task.id, changes)}
        submitLabel="Save changes"
      />
    </div>
  )
}

export default EditTaskPage
