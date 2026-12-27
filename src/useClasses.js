import { useContext } from 'react'
import { DataContext } from './dataContext'

// A class is { id, subject, day, start, end, room }.
// day is 1 for Monday to 7 for Sunday, and times are 24-hour 'HH:MM'.
export function useClasses() {
  const { items, addItem, updateItem, deleteItem } = useContext(DataContext).classes

  return { classes: items, addClass: addItem, updateClass: updateItem, deleteClass: deleteItem }
}
