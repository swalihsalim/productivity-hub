import { createContext } from 'react'

// Holds the user's tasks, classes and deadlines.
// DataProvider fills it from the database, and DemoProvider fills it with sample data.
export const DataContext = createContext(null)
