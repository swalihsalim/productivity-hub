import { useState } from 'react'
import { Route, Routes } from 'react-router'
import DataProvider from './DataProvider'
import DemoProvider from './DemoProvider'
import Layout from './Layout'
import Dashboard from './pages/Dashboard'
import Deadlines from './pages/Deadlines'
import Login from './pages/Login'
import NewPassword from './pages/NewPassword'
import NotFound from './pages/NotFound'
import Study from './pages/Study'
import Tasks from './pages/Tasks'
import Timetable from './pages/Timetable'
import { openedResetLink } from './supabase'
import { useSession } from './useSession'

function Screens({ name }) {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Dashboard name={name} />} />
        <Route path="/tasks" element={<Tasks />} />
        <Route path="/timetable" element={<Timetable />} />
        <Route path="/deadlines" element={<Deadlines />} />
        <Route path="/study" element={<Study />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}

export default function App() {
  const session = useSession()
  const [resetting, setResetting] = useState(openedResetLink)

  // sessionStorage lasts until the tab closes, so refreshing stays in the demo
  const [inDemo, setInDemo] = useState(() => sessionStorage.getItem('demo') === 'on')

  function startDemo() {
    sessionStorage.setItem('demo', 'on')
    setInDemo(true)
  }

  function leaveDemo() {
    sessionStorage.removeItem('demo')
    setInDemo(false)
  }

  if (session === undefined) return null

  if (session === null) {
    if (!inDemo) return <Login onTryDemo={startDemo} />
    return (
      <DemoProvider onLeave={leaveDemo}>
        <Screens />
      </DemoProvider>
    )
  }

  if (resetting) return <NewPassword onDone={() => setResetting(false)} />

  return (
    // The key gives each account a fresh start, so no data carries over between users
    <DataProvider key={session.user.id} userId={session.user.id}>
      <Screens name={session.user.user_metadata.name} />
    </DataProvider>
  )
}
