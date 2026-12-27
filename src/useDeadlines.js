import { useContext } from 'react'
import { DataContext } from './dataContext'

// A deadline is { id, title, subject, type, date }, with date as 'YYYY-MM-DD'.
export function useDeadlines() {
  const { items, addItem, updateItem, deleteItem } = useContext(DataContext).deadlines

  return { deadlines: items, addDeadline: addItem, updateDeadline: updateItem, deleteDeadline: deleteItem }
}
