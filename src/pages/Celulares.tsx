import PageTitle from '../components/PageTitle'
import ProductList from '../components/ProductList'
import { useSettings } from '../context/SettingsContext'

export default function Celulares() {
  const { t } = useSettings()
  return (
    <section className="container page-section">
      <PageTitle eyebrow={t.catalog.phonesEyebrow} title={t.catalog.phonesTitle} text={t.catalog.phonesText} />
      <ProductList category="smartphones" />
    </section>
  )
}
