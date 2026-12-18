import type { Section } from '@/content'

export function Faq({ items }: { items: Section[] }) {
  return (
    <>
      {items.map((item) => (
        <section className="faq" key={item.heading}>
          <h3>{item.heading}</h3>
          <p>{item.body}</p>
        </section>
      ))}
    </>
  )
}
