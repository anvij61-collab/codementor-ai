import { Menu } from 'lucide-react'
import { useLanguage } from '../../context/LanguageContext'
import LanguageSelect from '../ui/LanguageSelect'
import ThemeToggle from '../ui/ThemeToggle'

export default function Header({ onMenuOpen }) {
  const { t } = useLanguage()

  return (
    <header className="sticky top-0 z-20 border-b border-slate-200/80 bg-white/80 backdrop-blur-md dark:border-slate-800 dark:bg-slate-950/80">
      <div className="flex items-center justify-between gap-3 px-4 py-3 sm:px-6">
        <button
          type="button"
          className="rounded-xl border border-slate-200 p-2 text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800 lg:hidden"
          onClick={onMenuOpen}
          aria-label={t.openMenu}
        >
          <Menu className="h-5 w-5" />
        </button>

        <div className="hidden min-w-0 lg:block">
          <p className="truncate text-sm font-semibold text-slate-900 dark:text-white">{t.appName}</p>
          <p className="truncate text-xs text-slate-500">{t.tagline}</p>
        </div>

        <div className="ml-auto flex items-center gap-2 sm:gap-3">
          <div className="w-32 sm:w-40">
            <LanguageSelect compact />
          </div>
          <ThemeToggle />
        </div>
      </div>
    </header>
  )
}
