import { Link } from 'react-router-dom'
import { ArrowRight, BookOpen, GraduationCap, MessageSquareQuote } from 'lucide-react'
import Card from '../components/ui/Card'
import HealthBadge from '../components/ui/HealthBadge'
import PageHeader from '../components/ui/PageHeader'
import { useLanguage } from '../context/LanguageContext'

export default function DashboardPage() {
  const { t } = useLanguage()

  const sections = [
    {
      to: '/dsa-shelf',
      title: t.cardDsaTitle,
      body: t.cardDsaBody,
      icon: BookOpen,
    },
    {
      to: '/interview-shelf',
      title: t.cardInterviewTitle,
      body: t.cardInterviewBody,
      icon: MessageSquareQuote,
    },
    {
      to: '/learning-desk',
      title: t.cardDeskTitle,
      body: t.cardDeskBody,
      icon: GraduationCap,
    },
  ]

  return (
    <div>
      <PageHeader title={t.welcome} subtitle={t.welcomeSubtitle} />

      <div className="grid gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2 bg-gradient-to-br from-indigo-600 to-violet-600 text-white shadow-lg shadow-indigo-500/20">
          <p className="text-sm font-medium text-indigo-100">{t.overview}</p>
          <h2 className="mt-2 text-2xl font-semibold">{t.appName}</h2>
          <p className="mt-2 max-w-xl text-sm leading-6 text-indigo-100">{t.placeholderBody}</p>
        </Card>
        <HealthBadge />
      </div>

      <div className="mt-6 grid gap-4 md:grid-cols-3">
        {sections.map((section) => {
          const Icon = section.icon
          return (
            <Card key={section.to} className="flex flex-col">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 dark:bg-indigo-500/15 dark:text-indigo-300">
                <Icon className="h-5 w-5" />
              </div>
              <h3 className="mt-4 text-lg font-semibold text-slate-900 dark:text-white">
                {section.title}
              </h3>
              <p className="mt-2 flex-1 text-sm leading-6 text-slate-500 dark:text-slate-400">
                {section.body}
              </p>
              <Link
                to={section.to}
                className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-indigo-600 hover:text-indigo-500 dark:text-indigo-300"
              >
                {t.openSection}
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Card>
          )
        })}
      </div>
    </div>
  )
}
