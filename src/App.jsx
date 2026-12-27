import { Route, Routes } from 'react-router'
import Layout from './Layout'
import ComingSoon from './pages/ComingSoon'
import Dashboard from './pages/Dashboard'
import NotFound from './pages/NotFound'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Dashboard />} />
        <Route path="/tasks" element={<ComingSoon title="Tasks" subtitle="Everything you need to get done." />} />
        <Route path="/timetable" element={<ComingSoon title="Timetable" subtitle="Your classes for the week." />} />
        <Route path="/deadlines" element={<ComingSoon title="Deadlines" subtitle="What is due, and when." />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}
