import { useEffect, useRef } from 'react'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import { useSettings } from '../context/SettingsContext'

export const FALLBACK =
  'data:image/svg+xml;utf8,' +
  encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="700" height="400"><rect width="100%" height="100%" fill="#e4eaf0"/><text x="50%" y="50%" fill="#667386" font-family="sans-serif" font-size="24" text-anchor="middle">Cellular World</text></svg>')

export interface GalleryPhoto {
  src: string
  title: string
  detail: string
  features: string[]
}

interface Props {
  photo: GalleryPhoto
  onClose: () => void
  onPrev: () => void
  onNext: () => void
}

// Ventana modal con la foto ampliada y sus características.
export default function Lightbox({ photo, onClose, onPrev, onNext }: Props) {
  const { t } = useSettings()
  const closeRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    closeRef.current?.focus()
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowLeft') onPrev()
      if (e.key === 'ArrowRight') onNext()
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [onClose, onPrev, onNext])

  return (
    <div className="lightbox" role="dialog" aria-modal="true" aria-label={photo.title} onClick={onClose}>
      <div className="lightbox-content" onClick={e => e.stopPropagation()}>
        <button ref={closeRef} className="lightbox-close" onClick={onClose} aria-label={t.gallery.close}><X /></button>
        <img src={photo.src} alt={photo.title} onError={e => { e.currentTarget.src = FALLBACK }} />
        <div className="lightbox-info">
          <h3>{photo.title}</h3>
          <p>{photo.detail}</p>
          <h4>{t.gallery.featuresTitle}</h4>
          <ul>{photo.features.map(f => <li key={f}>{f}</li>)}</ul>
          <div className="lightbox-nav">
            <button className="button button-outline" onClick={onPrev}><ChevronLeft size={18} /> {t.gallery.prev}</button>
            <button className="button button-outline" onClick={onNext}>{t.gallery.next} <ChevronRight size={18} /></button>
          </div>
        </div>
      </div>
    </div>
  )
}
