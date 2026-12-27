import { Route, Routes } from 'react-router'
import Layout from './Layout'
import ComingSoon from './pages/ComingSoon'
import Dashboard from './pages/Dashboard'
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
        <Route path="/deadlines" element={<ComingSoon title="Deadlines" subtitle="What is due, and when." />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}
