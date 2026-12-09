import { Link, NavLink } from 'react-router-dom'
import { Menu, Smartphone, X } from 'lucide-react'
import { useState } from 'react'
import { useSettings } from '../context/SettingsContext'
import ThemeSelector from './ThemeSelector'
import FontSizeSelector from './FontSizeSelector'
import LanguageSelector from './LanguageSelector'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const { t } = useSettings()
  const links = [
    { to: '/', label: t.nav.home },
    { to: '/celulares', label: t.nav.phones },
    { to: '/accesorios', label: t.nav.accessories },
    { to: '/nosotros', label: t.nav.about },
    { to: '/contacto', label: t.nav.contact },
  ]
  return (
    <header className="site-header">
      <div className="topbar">
        <Link to="/" className="brand">
          <span className="brand-icon"><Smartphone size={23} /></span>
          <span>Cellular <b>World</b></span>
        </Link>
        <button className="menu-toggle" onClick={() => setOpen(!open)} aria-label={open ? t.nav.closeMenu : t.nav.openMenu} aria-expanded={open}>
          {open ? <X /> : <Menu />}
        </button>
        <nav className={open ? 'nav-links open' : 'nav-links'} aria-label={t.nav.mainMenu}>
          {links.map(link => (
            <NavLink key={link.to} to={link.to} end={link.to === '/'} onClick={() => setOpen(false)}>{link.label}</NavLink>
          ))}
        </nav>
        <div className="settings-tools">
          <LanguageSelector />
          <FontSizeSelector />
          <ThemeSelector />
        </div>
      </div>
    </header>
  )
}
