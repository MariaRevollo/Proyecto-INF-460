import { MessageSquare, Trash2 } from 'lucide-react'
import { useSettings } from '../context/SettingsContext'
import type { Inquiry } from '../types'

interface Props {
  items: Inquiry[]
  onRemove: (id: number) => void
  onClear: () => void
}

export default function InquiryList({ items, onRemove, onClear }: Props) {
  const { t, language } = useSettings()
  const locale = language === 'es' ? 'es-BO' : 'en-US'
  return (
    <section className="inquiry-section" aria-labelledby="inquiry-title">
      <div className="inquiry-head">
        <h2 id="inquiry-title">{t.contact.listTitle} ({items.length})</h2>
        {items.length > 0 && <button className="button button-outline" onClick={onClear}>{t.contact.clear}</button>}
      </div>
      {items.length === 0 ? (
        <p className="muted">{t.contact.listEmpty}</p>
      ) : (
        <ul className="inquiry-list">
          {items.map(item => (
            <li key={item.id} className="inquiry-item">
              <MessageSquare aria-hidden="true" />
              <div>
                <b>{item.name}</b> <span className="muted">· {item.email}</span>
                <div className="inquiry-meta">
                  {t.contact.topics[Number(item.topic)] ?? item.topic} · {new Date(item.date).toLocaleString(locale)}
                </div>
                <p>{item.message}</p>
              </div>
              <button className="icon-button" onClick={() => onRemove(item.id)} aria-label={`${t.contact.remove}: ${item.name}`} title={t.contact.remove}>
                <Trash2 size={18} />
              </button>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}
