import { useSettings, type Theme } from '../context/SettingsContext'

const themes: Theme[] = ['blue', 'green', 'purple']

export default function ThemeSelector() {
  const { theme, setTheme, t } = useSettings()
  return (
    <label className="setting-control" title={t.settings.colorTitle}>
      <span>{t.settings.color}</span>
      <select value={theme} onChange={e => setTheme(e.target.value as Theme)} aria-label={t.settings.colorTitle}>
        {themes.map(item => <option key={item} value={item}>{t.settings.themeOptions[item]}</option>)}
      </select>
    </label>
  )
}
