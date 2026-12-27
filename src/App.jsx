import { Route, Routes } from 'react-router'
import DataProvider from './DataProvider'
import Layout from './Layout'
import Dashboard from './pages/Dashboard'
import Deadlines from './pages/Deadlines'
import Login from './pages/Login'
import NotFound from './pages/NotFound'
import Tasks from './pages/Tasks'
import Timetable from './pages/Timetable'
import { useSession } from './useSession'

export default function App() {
  const session = useSession()

  if (session === undefined) return null
  if (session === null) return <Login />

  return (
    // The key gives each account a fresh start, so no data carries over between users
    <DataProvider key={session.user.id}>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Dashboard name={session.user.user_metadata.name} />} />
          <Route path="/tasks" element={<Tasks />} />
          <Route path="/timetable" element={<Timetable />} />
          <Route path="/deadlines" element={<Deadlines />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </DataProvider>
  )
}
