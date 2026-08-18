import { Kicker, SlotImage, useReveal } from '../components.jsx'
import { VENTURES } from '../content.js'

export default function Ventures() {
  useReveal()
  return (
    <section className="section page-head">
      <Kicker>Ventures</Kicker>
      <h1 className="section-heading reveal">The things I own and build.</h1>
      <p className="page-lede reveal">
        Three ventures, one thread: technology and strategy in service of people who are
        usually left out.
      </p>
      <div className="venture-list">
        {VENTURES.map((v) => (
          <article key={v.name} className="featured venture reveal" style={{ '--brand': v.color }}>
            <span className="badge">{v.badge}</span>
            <h2>{v.name}</h2>
            <p className="featured-role">
              {v.role} · {v.period}
            </p>
            <p className="venture-text">{v.text}</p>
            <ul className="venture-points">
              {v.points.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
            <SlotImage src={v.photo} alt={v.name} />
          </article>
        ))}
      </div>
    </section>
  )
}
