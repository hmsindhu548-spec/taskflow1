import TaskForm from '../components/TaskForm.jsx'
import useTasks from '../context/useTasks.js'

function AddTaskPage() {
  const { addTask } = useTasks()

  return (
    <div className="form-layout">
      <TaskForm onSave={addTask} submitLabel="Create task" />
    </div>
  )
}

export default AddTaskPage
