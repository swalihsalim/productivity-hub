import { Link } from 'react-router'
import PageHeader from '../PageHeader'

export default function NotFound() {
  return (
    <>
      <PageHeader title="Page not found" subtitle="There is nothing at this address." />
      <Link to="/" className="font-medium text-indigo-600 hover:underline dark:text-indigo-400">
        Back to the dashboard
      </Link>
    </>
  )
}
