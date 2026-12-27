import { useSavedList } from './useSavedList'

// A deadline is { id, title, subject, type, date }, with date as 'YYYY-MM-DD'.
export function useDeadlines() {
  const { items, addItem, updateItem, deleteItem } = useSavedList('deadlines')

  return { deadlines: items, addDeadline: addItem, updateDeadline: updateItem, deleteDeadline: deleteItem }
}
