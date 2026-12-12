import Card from '../components/ui/Card'
import PageHeader from '../components/ui/PageHeader'

export default function PlaceholderPage({ title, subtitle, body }) {
  return (
    <div>
      <PageHeader title={title} subtitle={subtitle} />
      <Card>
        <p className="text-sm leading-6 text-slate-600 dark:text-slate-300">{body}</p>
      </Card>
    </div>
  )
}
