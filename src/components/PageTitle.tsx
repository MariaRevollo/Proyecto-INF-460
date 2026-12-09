interface Props {
  eyebrow: string
  title: string
  text?: string
}

export default function PageTitle({ eyebrow, title, text }: Props) {
  return (
    <div className="page-title">
      <span className="eyebrow">{eyebrow}</span>
      <h1>{title}</h1>
      {text && <p>{text}</p>}
    </div>
  )
}
