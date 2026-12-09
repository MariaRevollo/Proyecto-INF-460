import { Search } from 'lucide-react'
import { useSettings } from '../context/SettingsContext'

export type SortMode = 'default' | 'priceAsc' | 'priceDesc' | 'rating'

interface Props {
  query: string
  sort: SortMode
  onQuery: (value: string) => void
  onSort: (value: SortMode) => void
}

export default function ProductFilters({ query, sort, onQuery, onSort }: Props) {
  const { t } = useSettings()
  return (
    <div className="filters">
      <label className="search-box">
        <Search size={16} aria-hidden="true" />
        <input type="search" value={query} onChange={e => onQuery(e.target.value)} placeholder={t.catalog.search} aria-label={t.catalog.search} />
      </label>
      <label className="sort-box">
        <span>{t.catalog.sortBy}</span>
        <select value={sort} onChange={e => onSort(e.target.value as SortMode)}>
          <option value="default">{t.catalog.sortDefault}</option>
          <option value="priceAsc">{t.catalog.sortPriceAsc}</option>
          <option value="priceDesc">{t.catalog.sortPriceDesc}</option>
          <option value="rating">{t.catalog.sortRating}</option>
        </select>
      </label>
    </div>
  )
}
