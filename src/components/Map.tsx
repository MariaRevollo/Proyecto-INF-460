import { ExternalLink } from 'lucide-react'
import { useSettings } from '../context/SettingsContext'
import { STORE } from '../config'

export default function Map() {
  const { t } = useSettings()
  const query = encodeURIComponent(STORE.mapQuery)
  return (
    <div className="map-wrap">
      <iframe title={t.about.mapAlt} src={`https://www.google.com/maps?q=${query}&output=embed`} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
      <p>
        {STORE.address} ·{' '}
        <a href={`https://maps.app.goo.gl/FSwXT3XrGSVWJSGj9=${query}`} target="_blank" rel="noreferrer">
          {t.about.mapOpen} <ExternalLink size={13} />
        </a>
      </p>
    </div>
  )
}
