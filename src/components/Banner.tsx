import { Link } from 'react-router-dom'
import { ArrowRight, Smartphone } from 'lucide-react'
import { useSettings } from '../context/SettingsContext'

export default function Banner() {
  const { t } = useSettings()
  return (
    <section className="hero">
      <div className="hero-content">
        <span className="eyebrow">{t.banner.eyebrow}</span>
        <h1>{t.banner.title1}<br /><span>{t.banner.title2}</span></h1>
        <p>{t.banner.text}</p>
        <Link className="button button-light" to="/celulares">{t.banner.cta} <ArrowRight size={18} /></Link>
      </div>
      <div className="hero-art" aria-hidden="true">
        <div className="hero-circle"><Smartphone size={150} strokeWidth={1.1} /></div>
        <span className="hero-tag">{t.banner.tag}</span>
      </div>
    </section>
  )
}
