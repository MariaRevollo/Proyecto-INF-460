import { useCallback, useState } from 'react'
import { useSettings } from '../context/SettingsContext'
import Lightbox, { FALLBACK, type GalleryPhoto } from './Lightbox'

const images = [
  'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=900',
  'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=900',
  'https://images.unsplash.com/photo-1605236453806-6ff36851218e?w=900',
]

export default function Gallery() {
  const { t } = useSettings()
  const [current, setCurrent] = useState<number | null>(null)

  const photos: GalleryPhoto[] = t.gallery.photos.map((p, i) => ({ ...p, src: images[i] }))
  const close = useCallback(() => setCurrent(null), [])
  const prev = useCallback(() => setCurrent(i => (i === null ? i : (i + images.length - 1) % images.length)), [])
  const next = useCallback(() => setCurrent(i => (i === null ? i : (i + 1) % images.length)), [])

  return (
    <>
      <div className="gallery-grid">
        {photos.map((photo, i) => (
          <article className="gallery-item" key={photo.src}>
            <button className="gallery-open" onClick={() => setCurrent(i)} aria-label={`${t.gallery.open} ${photo.title}`}>
              <img src={photo.src} alt={photo.title} loading="lazy" onError={e => { e.currentTarget.src = FALLBACK }} />
            </button>
            <div>
              <h3>{photo.title}</h3>
              <p>{photo.detail}</p>
              <ul className="feature-list">
                {photo.features.map(f => <li key={f}>{f}</li>)}
              </ul>
            </div>
          </article>
        ))}
      </div>
      {current !== null && <Lightbox photo={photos[current]} onClose={close} onPrev={prev} onNext={next} />}
    </>
  )
}
