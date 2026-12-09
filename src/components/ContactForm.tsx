import { useState, type FormEvent } from 'react'
import { useSettings } from '../context/SettingsContext'
import type { Inquiry } from '../types'

interface Props {
  onSubmit: (inquiry: Omit<Inquiry, 'id' | 'date'>) => void
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export default function ContactForm({ onSubmit }: Props) {
  const { t } = useSettings()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [topicIndex, setTopicIndex] = useState(0)
  const [message, setMessage] = useState('')
  const [errors, setErrors] = useState<{ name?: string; email?: string; message?: string }>({})
  const [sent, setSent] = useState(false)

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const found: typeof errors = {}
    if (name.trim().length < 3) found.name = t.contact.errName
    if (!EMAIL_RE.test(email.trim())) found.email = t.contact.errEmail
    if (message.trim().length < 10) found.message = t.contact.errMessage
    setErrors(found)
    if (Object.keys(found).length > 0) {
      setSent(false)
      return
    }
    // Se guarda el índice del tema para que la lista se muestre en el idioma activo.
    onSubmit({ name: name.trim(), email: email.trim(), topic: String(topicIndex), message: message.trim() })
    setName('')
    setEmail('')
    setMessage('')
    setTopicIndex(0)
    setSent(true)
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit} noValidate>
      <label>
        {t.contact.name}
        <input name="name" value={name} onChange={e => setName(e.target.value)} placeholder={t.contact.namePh} aria-invalid={!!errors.name} />
        {errors.name && <span className="field-error" role="alert">{errors.name}</span>}
      </label>
      <label>
        {t.contact.emailLabel}
        <input type="email" name="email" value={email} onChange={e => setEmail(e.target.value)} placeholder={t.contact.emailPh} aria-invalid={!!errors.email} />
        {errors.email && <span className="field-error" role="alert">{errors.email}</span>}
      </label>
      <label>
        {t.contact.topic}
        <select name="topic" value={topicIndex} onChange={e => setTopicIndex(Number(e.target.value))}>
          {t.contact.topics.map((topic, i) => <option key={topic} value={i}>{topic}</option>)}
        </select>
      </label>
      <label>
        {t.contact.message}
        <textarea name="message" rows={4} value={message} onChange={e => setMessage(e.target.value)} placeholder={t.contact.messagePh} aria-invalid={!!errors.message} />
        {errors.message && <span className="field-error" role="alert">{errors.message}</span>}
      </label>
      <button className="button button-primary" type="submit">{t.contact.submit}</button>
      {sent && <p className="success-message" role="status">{t.contact.success}</p>}
    </form>
  )
}
