import { useSettings, type FontSize } from '../context/SettingsContext'

const sizes: FontSize[] = ['small', 'medium', 'normal', 'large', 'xlarge']

export default function FontSizeSelector() {
  const { fontSize, setFontSize, t } = useSettings()
  return (
    <label className="setting-control" title={t.settings.fontTitle}>
      <span>{t.settings.fontSize}</span>
      <select value={fontSize} onChange={e => setFontSize(e.target.value as FontSize)} aria-label={t.settings.fontTitle}>
        {sizes.map(size => <option key={size} value={size}>{t.settings.fontOptions[size]}</option>)}
      </select>
    </label>
  )
}
