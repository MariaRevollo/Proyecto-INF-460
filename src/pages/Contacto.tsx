import { useState } from 'react'
import { Mail, MapPin, Phone } from 'lucide-react'
import ContactForm from '../components/ContactForm'
import InquiryList from '../components/InquiryList'
import PageTitle from '../components/PageTitle'
import { useSettings } from '../context/SettingsContext'
import { STORE } from '../config'
import { loadInquiries, saveInquiries } from '../services/inquiryStorage'
import type { Inquiry } from '../types'

export default function Contacto() {
  const { t } = useSettings()
  const [items, setItems] = useState<Inquiry[]>(loadInquiries)

  function update(next: Inquiry[]) {
    setItems(next)
    saveInquiries(next)
  }

  return (
    <section className="container page-section">
      <PageTitle eyebrow={t.contact.eyebrow} title={t.contact.title} text={t.contact.text} />
      <div className="contact-layout">
        <div>
          <h2>{t.contact.infoTitle}</h2>
          <div className="contact-detail"><MapPin /><div><b>{t.contact.location}</b><span>{STORE.address}</span></div></div>
          <div className="contact-detail"><Phone /><div><b>{t.contact.phone}</b><span>{STORE.phone}</span></div></div>
          <div className="contact-detail"><Mail /><div><b>{t.contact.email}</b><span>{STORE.email}</span></div></div>
        </div>
        <div className="form-card">
          <h2>{t.contact.formTitle}</h2>
          <ContactForm onSubmit={data => update([{ ...data, id: Date.now(), date: new Date().toISOString() }, ...items])} />
        </div>
      </div>
      <InquiryList items={items} onRemove={id => update(items.filter(i => i.id !== id))} onClear={() => update([])} />
    </section>
  )
}
