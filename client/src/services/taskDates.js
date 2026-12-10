export function isTaskOverdue(task, today) {
  const dueDate = new Date(`${task.dueDate}T00:00:00`)
  return task.status !== 'Completed' && dueDate < today
}
