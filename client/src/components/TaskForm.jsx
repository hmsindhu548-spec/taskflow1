import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

const blankTask = {
  title: '',
  description: '',
  priority: 'Medium',
  status: 'Pending',
  dueDate: '',
}

function TaskForm({ initialTask = blankTask, onSave, submitLabel }) {
  const [values, setValues] = useState({ ...blankTask, ...initialTask })
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const navigate = useNavigate()

  function handleChange(event) {
    const { name, value } = event.target
    setValues((current) => ({ ...current, [name]: value }))
  }

  async function handleSubmit(event) {
    event.preventDefault()
    setBusy(true)
    setError('')
    try {
      await onSave(values)
      navigate('/tasks')
    } catch (requestError) {
      setError(requestError.message)
    } finally {
      setBusy(false)
    }
  }

  return (
    <form className="form-card" onSubmit={handleSubmit}>
      <span className="eyebrow">Task details</span>
      <h1>{submitLabel === 'Create task' ? 'Add a new task' : 'Edit task'}</h1>
      <p className="form-intro">Give your task a clear name, then choose its priority and due date.</p>

      <div className="form-fields">
        <div className="form-group">
          <label htmlFor="title">Task title</label>
          <input
            className="field"
            id="title"
            name="title"
            onChange={handleChange}
            placeholder="e.g. Prepare project presentation"
            required
            value={values.title}
            maxLength={120}
          />
        </div>

        <div className="form-group">
          <label htmlFor="description">Description <span>(optional)</span></label>
          <textarea
            className="textarea-field"
            id="description"
            name="description"
            onChange={handleChange}
            placeholder="Add a few details to help you get started..."
            value={values.description}
            maxLength={1000}
          />
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="priority">Priority</label>
            <select className="select-field" id="priority" name="priority" onChange={handleChange} value={values.priority}>
              <option>High</option>
              <option>Medium</option>
              <option>Low</option>
            </select>
          </div>
          <div className="form-group">
            <label htmlFor="status">Status</label>
            <select className="select-field" id="status" name="status" onChange={handleChange} value={values.status}>
              <option>Pending</option>
              <option>In Progress</option>
              <option>Completed</option>
            </select>
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="dueDate">Due date</label>
          <input
            className="field"
            id="dueDate"
            name="dueDate"
            onChange={handleChange}
            required
            type="date"
            value={values.dueDate}
          />
        </div>
      </div>

      <div className="form-actions">
        <button className="button secondary" onClick={() => navigate('/tasks')} type="button">Cancel</button>
        {error && <p className="auth-message" role="alert">{error}</p>}
        <button className="button" disabled={busy} type="submit">{busy ? 'Saving...' : submitLabel}</button>
      </div>
    </form>
  )
}

export default TaskForm
