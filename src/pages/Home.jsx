import { Link } from 'react-router-dom'
import GlobeScene from '../GlobeScene.jsx'
import {
  BrandMark,
  Kicker,
  Portrait,
  ServiceCard,
  StatsRow,
  useReveal,
} from '../components.jsx'
import { EMPLOYERS, GLOBE_COPY, IDENTITY, SERVICES, VENTURES } from '../content.js'

export default function Home() {
  useReveal()
  const featured = VENTURES.find((v) => v.featured)
  return (
    <>
      <header className="hero">
        <div className="hero-text">
          <p className="hero-kicker reveal">
            <span className="kicker-line" />
            {IDENTITY.location}
          </p>
          <h1 className="hero-name reveal">{IDENTITY.name}</h1>
          <p className="hero-role reveal">{IDENTITY.role}</p>
          <p className="hero-value reveal">{IDENTITY.value}</p>
          <div className="hero-cta reveal">
            <Link className="btn btn-primary" to="/experience">
              See the work
            </Link>
            <Link className="btn btn-ghost" to="/contact">
              Let’s connect
            </Link>
          </div>
        </div>
        <Portrait />
      </header>

      <section className="employer-band">
        <p className="employer-label reveal">Organizations I’ve worked with</p>
        <div className="employer-strip reveal">
          {EMPLOYERS.map((b) => (
            <BrandMark key={b.slug} brand={b} />
          ))}
        </div>
      </section>

      <StatsRow />

      <section className="globe-band">
        <div className="globe-copy reveal">
          <Kicker>{GLOBE_COPY.kicker}</Kicker>
          <h2 className="section-heading">{GLOBE_COPY.heading}</h2>
          <p className="globe-text">{GLOBE_COPY.text}</p>
        </div>
        <GlobeScene />
      </section>

      <section className="section">
        <Kicker>Services</Kicker>
        <h2 className="section-heading reveal">What I can do for you.</h2>
        <div className="service-grid">
          {SERVICES.map((s) => (
            <ServiceCard key={s.num} service={s} compact />
          ))}
        </div>
        <div className="section-cta reveal">
          <Link className="btn btn-ghost" to="/services">
            Explore all services →
          </Link>
        </div>
      </section>

      <section className="section">
        <Kicker>Featured venture</Kicker>
        <article className="featured reveal" style={{ '--brand': featured.color }}>
          <span className="badge">{featured.badge}</span>
          <h2>{featured.name}</h2>
          <p className="featured-role">
            {featured.role} · {featured.period}
          </p>
          <p>{featured.text}</p>
          <div className="section-cta">
            <Link className="btn btn-ghost" to="/ventures">
              All ventures →
            </Link>
          </div>
        </article>
      </section>

      <section className="section cta-band reveal">
        <h2 className="section-heading">Let’s build something that matters.</h2>
        <p className="contact-lede">{IDENTITY.openTo}</p>
        <Link className="btn btn-primary" to="/contact">
          Start a conversation
        </Link>
      </section>
    </>
  )
}
