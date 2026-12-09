import { Link } from 'react-router-dom'
import { ArrowRight, ShieldCheck, Truck, Headphones } from 'lucide-react'
import Banner from '../components/Banner'
import Gallery from '../components/Gallery'
import { useSettings } from '../context/SettingsContext'

const icons = [ShieldCheck, Truck, Headphones]

export default function Inicio() {
  const { t } = useSettings()
  return (
    <>
      <div className="container"><Banner /></div>
      <section className="container section">
        <div className="section-heading">
          <div><span className="eyebrow">{t.home.whyEyebrow}</span><h2>{t.home.whyTitle}</h2></div>
          <p>{t.home.whyText}</p>
        </div>
        <div className="benefit-grid">
          {t.home.benefits.map((b, i) => {
            const Icon = icons[i]
            return <article key={b.title}><Icon /><h3>{b.title}</h3><p>{b.text}</p></article>
          })}
        </div>
      </section>
      <section className="soft-section">
        <div className="container section">
          <div className="section-heading">
            <div><span className="eyebrow">{t.home.galleryEyebrow}</span><h2>{t.home.galleryTitle}</h2></div>
            <Link className="text-link" to="/nosotros">{t.home.aboutLink} <ArrowRight size={16} /></Link>
          </div>
          <Gallery />
        </div>
      </section>
      <section className="container cta">
        <div><span className="eyebrow">{t.home.ctaEyebrow}</span><h2>{t.home.ctaTitle}</h2></div>
        <Link className="button button-primary" to="/celulares">{t.home.ctaButton} <ArrowRight size={18} /></Link>
      </section>
    </>
  )
}
