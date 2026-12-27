import { useContext } from 'react'
import { DataContext } from './dataContext'

// A task is { id, title, subject, priority, due, completedAt }.
// due is 'YYYY-MM-DD' or '', and completedAt is null until the task is done.
export function useTasks() {
  const { items, addItem, updateItem, deleteItem } = useContext(DataContext).tasks

  return { tasks: items, addTask: addItem, updateTask: updateItem, deleteTask: deleteItem }
}
