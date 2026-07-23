type Props = { index: string; title: string; description?: string }
export default function SectionHeading({ index, title, description }: Props) {
  return <div className="section-heading"><div><i aria-hidden="true" /> <span>{title}</span><small>{index}</small></div>{description && <p>{description}</p>}</div>
}
