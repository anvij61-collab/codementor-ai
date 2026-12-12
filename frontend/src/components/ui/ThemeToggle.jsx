import { Moon, Sun } from 'lucide-react'
import { useLanguage } from '../../context/LanguageContext'
import { useTheme } from '../../context/ThemeContext'

export default function ThemeToggle() {
  const { isDark, setTheme } = useTheme()
  const { t } = useLanguage()

  return (
    <div className="inline-flex rounded-xl border border-slate-200 bg-slate-50 p-1 dark:border-slate-700 dark:bg-slate-800">
      <button
        type="button"
        onClick={() => setTheme('light')}
        aria-label={t.light}
        className={`inline-flex items-center gap-2 rounded-lg px-3 py-1.5 text-sm font-medium transition ${
          !isDark
            ? 'bg-white text-slate-900 shadow-sm dark:bg-slate-700 dark:text-white'
            : 'text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-white'
        }`}
        aria-pressed={!isDark}
      >
        <Sun className="h-4 w-4" />
        <span className="hidden sm:inline">{t.light}</span>
      </button>
      <button
        type="button"
        onClick={() => setTheme('dark')}
        aria-label={t.dark}
        className={`inline-flex items-center gap-2 rounded-lg px-3 py-1.5 text-sm font-medium transition ${
          isDark
            ? 'bg-white text-slate-900 shadow-sm dark:bg-slate-700 dark:text-white'
            : 'text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-white'
        }`}
        aria-pressed={isDark}
      >
        <Moon className="h-4 w-4" />
        <span className="hidden sm:inline">{t.dark}</span>
      </button>
    </div>
  )
}
