import Gallery from '../components/Gallery'
import Map from '../components/Map'
import PageTitle from '../components/PageTitle'
import { useSettings } from '../context/SettingsContext'

export default function Nosotros() {
  const { t } = useSettings()
  return (
    <section className="container page-section">
      <PageTitle eyebrow={t.about.eyebrow} title={t.about.title} text={t.about.subtitle} />
      <div className="about-layout">
        <div>
          <h2>{t.about.heading}</h2>
          <p>{t.about.p1}</p>
          <p>{t.about.p2}</p>
        </div>
        <div className="about-highlight"><strong>{t.about.highlight}</strong><span>{t.about.highlightSub}</span></div>
      </div>
      <h2 className="subheading">{t.about.galleryTitle}</h2>
      <Gallery />
      <h2 className="subheading">{t.about.mapTitle}</h2>
      <Map />
    </section>
  )
}
