import { useContext } from 'react'
import { DataContext } from './dataContext'

// A study session is { id, subject, date, minutes }, with date as 'YYYY-MM-DD'.
export function useStudySessions() {
  const { items, addItem, updateItem, deleteItem } = useContext(DataContext).studySessions

  return { sessions: items, addSession: addItem, updateSession: updateItem, deleteSession: deleteItem }
}
