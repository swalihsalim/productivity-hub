import { useSavedList } from './useSavedList'

// A task is { id, title, subject, priority, due, completedAt }.
// due is 'YYYY-MM-DD' or '', and completedAt is null until the task is done.
export function useTasks() {
  const { items, addItem, updateItem, deleteItem } = useSavedList('tasks')

  return {
    tasks: items,
    addTask: (values) => addItem({ ...values, completedAt: null }),
    updateTask: updateItem,
    deleteTask: deleteItem,
  }
}
