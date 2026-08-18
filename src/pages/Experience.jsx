import { Kicker, WorkCard, useReveal } from '../components.jsx'
import { COMMUNITY, WORK } from '../content.js'

export default function Experience() {
  useReveal()
  return (
    <>
      <section className="section page-head">
        <Kicker>Experience</Kicker>
        <h1 className="section-heading reveal">Where I’ve moved the needle.</h1>
        <p className="page-lede reveal">
          Every organization tells a story — and in the ones I stayed with, the roles kept
          growing. The tracks on each card show the climb.
        </p>
        <div className="work-list">
          {WORK.map((w) => (
            <WorkCard key={w.org} entry={w} />
          ))}
        </div>
      </section>

      <section className="section">
        <Kicker>Leadership & community</Kicker>
        <h2 className="section-heading reveal">The rooms I help lead.</h2>
        <div className="work-list">
          {COMMUNITY.map((c) => (
            <WorkCard key={c.org} entry={c} />
          ))}
        </div>
      </section>
    </>
  )
}
