import Card from '../components/ui/Card'
import LanguageSelect from '../components/ui/LanguageSelect'
import PageHeader from '../components/ui/PageHeader'
import ThemeToggle from '../components/ui/ThemeToggle'
import { useLanguage } from '../context/LanguageContext'

export default function SettingsPage() {
  const { t } = useLanguage()

  return (
    <div>
      <PageHeader title={t.settingsTitle} subtitle={t.settingsSubtitle} />

      <div className="grid gap-4 lg:grid-cols-2">
        <Card>
          <h2 className="text-base font-semibold text-slate-900 dark:text-white">{t.appearance}</h2>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{t.appearanceHint}</p>
          <div className="mt-4">
            <ThemeToggle />
          </div>
        </Card>

        <Card>
          <h2 className="text-base font-semibold text-slate-900 dark:text-white">{t.language}</h2>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{t.languageHint}</p>
          <div className="mt-4 max-w-xs">
            <LanguageSelect />
          </div>
        </Card>

        <Card className="lg:col-span-2">
          <h2 className="text-base font-semibold text-slate-900 dark:text-white">{t.about}</h2>
          <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">{t.aboutBody}</p>
        </Card>
      </div>
    </div>
  )
}
