import { useSettings, type Language } from '../context/SettingsContext'

export default function LanguageSelector() {
  const { language, setLanguage, t } = useSettings()
  return (
    <label className="setting-control" title={t.settings.languageTitle}>
      <span>{t.settings.language}</span>
      <select value={language} onChange={e => setLanguage(e.target.value as Language)} aria-label={t.settings.languageTitle}>
        <option value="es">ES</option>
        <option value="en">EN</option>
      </select>
    </label>
  )
}
