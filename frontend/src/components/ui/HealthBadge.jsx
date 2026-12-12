import { useEffect, useState } from 'react'
import { Activity, RefreshCw } from 'lucide-react'
import { fetchHealth } from '../../lib/api'
import { useLanguage } from '../../context/LanguageContext'

export default function HealthBadge() {
  const { t } = useLanguage()
  const [status, setStatus] = useState('checking')
  const [detail, setDetail] = useState(null)

  async function loadHealth() {
    setStatus('checking')
    try {
      const data = await fetchHealth()
      setDetail(data)
      setStatus('online')
    } catch {
      setDetail(null)
      setStatus('offline')
    }
  }

  useEffect(() => {
    loadHealth()
  }, [])

  const styles = {
    checking: 'border-amber-200 bg-amber-50 text-amber-800 dark:border-amber-900 dark:bg-amber-950/40 dark:text-amber-200',
    online: 'border-emerald-200 bg-emerald-50 text-emerald-800 dark:border-emerald-900 dark:bg-emerald-950/40 dark:text-emerald-200',
    offline: 'border-rose-200 bg-rose-50 text-rose-800 dark:border-rose-900 dark:bg-rose-950/40 dark:text-rose-200',
  }

  const labels = {
    checking: t.healthChecking,
    online: t.healthOnline,
    offline: t.healthOffline,
  }

  return (
    <div className={`rounded-2xl border p-5 ${styles[status]}`}>
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-2">
          <Activity className="h-5 w-5" />
          <div>
            <p className="text-sm font-semibold">{t.healthTitle}</p>
            <p className="text-sm">{labels[status]}</p>
          </div>
        </div>
        <button
          type="button"
          onClick={loadHealth}
          className="inline-flex items-center gap-1 rounded-lg px-2 py-1 text-xs font-medium hover:bg-black/5 dark:hover:bg-white/10"
        >
          <RefreshCw className="h-3.5 w-3.5" />
          {t.retry}
        </button>
      </div>
      <p className="mt-3 text-xs opacity-80">{t.healthHint}</p>
      {detail ? (
        <pre className="mt-3 overflow-x-auto rounded-lg bg-black/5 p-3 text-xs dark:bg-white/10">
          {JSON.stringify(detail, null, 2)}
        </pre>
      ) : null}
    </div>
  )
}
