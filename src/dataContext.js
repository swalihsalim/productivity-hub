import { createContext } from 'react'

// Holds the user's tasks, classes, deadlines and study time.
// DataProvider fills it from the database, and DemoProvider fills it with sample data.
export const DataContext = createContext(null)
