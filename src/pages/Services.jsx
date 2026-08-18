import { Link } from 'react-router-dom'
import { Kicker, ServiceCard, useReveal } from '../components.jsx'
import { SERVICES } from '../content.js'

export default function Services() {
  useReveal()
  return (
    <section className="section page-head">
      <Kicker>Services</Kicker>
      <h1 className="section-heading reveal">What I can do for you.</h1>
      <p className="page-lede reveal">
        Nine ways I help organizations grow — each one backed by delivered programs, real
        clients, and measurable results.
      </p>
      <div className="service-grid service-grid-detailed">
        {SERVICES.map((s) => (
          <ServiceCard key={s.num} service={s} />
        ))}
      </div>
      <div className="section-cta reveal">
        <Link className="btn btn-primary" to="/contact">
          Discuss your project →
        </Link>
      </div>
    </section>
  )
}
