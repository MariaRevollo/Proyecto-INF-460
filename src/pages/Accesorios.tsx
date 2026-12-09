import PageTitle from '../components/PageTitle'
import ProductList from '../components/ProductList'
import { useSettings } from '../context/SettingsContext'

export default function Accesorios() {
  const { t } = useSettings()
  return (
    <section className="container page-section">
      <PageTitle eyebrow={t.catalog.accEyebrow} title={t.catalog.accTitle} text={t.catalog.accText} />
      <ProductList category="mobile-accessories" />
    </section>
  )
}
