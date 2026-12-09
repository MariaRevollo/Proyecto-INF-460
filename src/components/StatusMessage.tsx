import { useSettings } from '../context/SettingsContext'

interface Props {
  loading: boolean
  error: boolean
  onRetry: () => void
}

export default function StatusMessage({ loading, error, onRetry }: Props) {
  const { t } = useSettings()
  if (loading) return <p className="notice" role="status">{t.catalog.loading}</p>
  if (error)
    return (
      <p className="notice error" role="alert">
        {t.catalog.error}{' '}
        <button className="link-button" onClick={onRetry}>{t.catalog.retry}</button>
      </p>
    )
  return null
}
