import { Route, Routes } from 'react-router'
import Layout from './Layout'
import Dashboard from './pages/Dashboard'
import Deadlines from './pages/Deadlines'
import NotFound from './pages/NotFound'
import Tasks from './pages/Tasks'
import Timetable from './pages/Timetable'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Dashboard />} />
        <Route path="/tasks" element={<Tasks />} />
        <Route path="/timetable" element={<Timetable />} />
        <Route path="/deadlines" element={<Deadlines />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}
