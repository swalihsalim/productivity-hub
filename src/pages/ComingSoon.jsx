import PageHeader from '../PageHeader'
import { card, muted } from '../styles'

export default function ComingSoon({ title, subtitle }) {
  return (
    <>
      <PageHeader title={title} subtitle={subtitle} />
      <section className={`${card} p-10 text-center`}>
        <p className={muted}>This screen is coming soon.</p>
      </section>
    </>
  )
}
