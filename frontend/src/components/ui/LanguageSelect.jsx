import { Languages } from 'lucide-react'
import { useLanguage } from '../../context/LanguageContext'
import { LANGUAGE_OPTIONS } from '../../lib/constants'

export default function LanguageSelect({ compact = false }) {
  const { language, setLanguage, t } = useLanguage()

  return (
    <label className={`flex items-center gap-2 ${compact ? '' : 'w-full'}`}>
      <span className="sr-only">{t.language}</span>
      {!compact ? <Languages className="h-4 w-4 text-slate-500" /> : null}
      <select
        value={language}
        onChange={(event) => setLanguage(event.target.value)}
        className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-700 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:focus:ring-indigo-900"
      >
        {LANGUAGE_OPTIONS.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </label>
  )
}
