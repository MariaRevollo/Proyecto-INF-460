import { Link } from 'react-router-dom'
import { Smartphone, MapPin, Phone, Mail } from 'lucide-react'
import { useSettings } from '../context/SettingsContext'
import { STORE } from '../config'

export default function Footer() {
  const { t } = useSettings()
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div>
          <div className="footer-brand"><Smartphone /> {STORE.name}</div>
          <p>{t.footer.tagline}</p>
        </div>
        <div>
          <h3>{t.footer.links}</h3>
          <Link to="/">{t.nav.home}</Link>
          <Link to="/celulares">{t.nav.phones}</Link>
          <Link to="/accesorios">{t.nav.accessories}</Link>
          <Link to="/nosotros">{t.nav.about}</Link>
          <Link to="/contacto">{t.nav.contact}</Link>
        </div>
        <div>
          <h3>{t.footer.contact}</h3>
          <p><MapPin size={15} /> {STORE.address}</p>
          <p><Phone size={15} /> {STORE.phone}</p>
          <p><Mail size={15} /> {STORE.email}</p>
        </div>
      </div>
      <div className="copyright">© {new Date().getFullYear()} {STORE.name}. {t.footer.rights}</div>
    </footer>
  )
}
