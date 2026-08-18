import { createContext, useContext, useEffect, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { FORM_ACCESS_KEY, FORM_ENDPOINT, IDENTITY, STATS } from './content.js'

/** Provides warp-transition navigation: go(to, event) plays a gold ripple
 *  from the click point, then swaps the page beneath it. */
export const TransitionCtx = createContext(null)

/** Adds .visible to elements with .reveal when they enter the viewport.
 *  Call once per page component. */
export function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll('.reveal')
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => e.isIntersecting && e.target.classList.add('visible')),
      { threshold: 0.15 },
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])
}

export function Nav() {
  const [open, setOpen] = useState(false)
  const warp = useContext(TransitionCtx)
  const links = [
    ['Home', '/'],
    ['Services', '/services'],
    ['Experience', '/experience'],
    ['Ventures', '/ventures'],
    ['About', '/about'],
    ['Contact', '/contact'],
  ]
  const goWarp = (to) => (e) => {
    setOpen(false)
    if (warp) {
      e.preventDefault()
      warp.go(to, e)
    }
  }
  return (
    <nav className="nav">
      <Link className="nav-brand" to="/" onClick={goWarp('/')}>
        {IDENTITY.firstName}
        <span className="dot">.</span>
      </Link>
      <button
        className="nav-toggle"
        aria-label="Toggle menu"
        aria-expanded={open}
        onClick={() => setOpen(!open)}
      >
        {open ? '✕' : '☰'}
      </button>
      <div className={`nav-links ${open ? 'open' : ''}`}>
        {links.map(([label, to]) => (
          <NavLink
            key={to}
            to={to}
            end={to === '/'}
            onClick={goWarp(to)}
            className={({ isActive }) => (isActive ? 'active' : undefined)}
          >
            {label}
          </NavLink>
        ))}
      </div>
    </nav>
  )
}

export function Footer() {
  return (
    <footer className="footer">
      <span>
        © {new Date().getFullYear()} {IDENTITY.name} · {IDENTITY.location}
      </span>
      <span className="footer-tag">Rooted in Monrovia. Connected to the world.</span>
    </footer>
  )
}

export function Kicker({ children }) {
  return (
    <p className="section-kicker reveal">
      <span className="kicker-line" />
      {children}
    </p>
  )
}

export function StatsRow() {
  return (
    <section className="stats-row">
      {STATS.map((s) => (
        <div key={s.label} className="stat reveal">
          <span className="stat-value">{s.value}</span>
          <span className="stat-label">{s.label}</span>
        </div>
      ))}
    </section>
  )
}

/** Logo tile: uses public/logos/<slug>.png when present, else a wordmark. */
export function BrandMark({ brand }) {
  const [hasLogo, setHasLogo] = useState(true)
  return (
    <span className="brand-mark" style={{ '--brand': brand.color }} title={brand.name}>
      {hasLogo ? (
        <img src={`/logos/${brand.slug}.png`} alt={brand.name} onError={() => setHasLogo(false)} />
      ) : (
        <span className="brand-wordmark">{brand.name}</span>
      )}
    </span>
  )
}

/** Role-progression stepper: earliest role at the bottom, current on top. */
export function GrowthTrack({ track }) {
  const steps = [...track].reverse()
  return (
    <div className="growth-track">
      {steps.map((s, i) => (
        <div key={s.role} className={`growth-step ${i === 0 ? 'current' : ''}`}>
          <span className="growth-dot" />
          <div>
            <p className="growth-role">{s.role}</p>
            <p className="growth-period">{s.period}</p>
          </div>
        </div>
      ))}
    </div>
  )
}

/** Story-driven org card: growth track on the left, story on the right. */
export function WorkCard({ entry }) {
  return (
    <article className="work-entry reveal" style={{ '--brand': entry.color }}>
      <div className="work-meta">
        <span className="work-marker" />
        <h3>{entry.org}</h3>
        <p className="work-period">{entry.period}</p>
        <GrowthTrack track={entry.track} />
      </div>
      <div className="work-body">
        <p className="work-context">{entry.context}</p>
        <ul>
          {entry.points.map((pt, i) => (
            <li key={i}>{pt}</li>
          ))}
        </ul>
        <p className="work-impact">{entry.impact}</p>
        <SlotImage src={entry.photo} alt={entry.org} />
      </div>
    </article>
  )
}

export function ServiceCard({ service, compact }) {
  return (
    <article className={`service reveal ${Number(service.num) % 2 === 0 ? 'service-alt' : ''}`}>
      <div className="service-top">
        <span className="service-num">{service.num}</span>
        {compact ? (
          <Link className="service-arrow" to="/services" aria-label={`${service.title} details`}>
            ↘
          </Link>
        ) : (
          <span className="service-arrow" aria-hidden="true">
            ↘
          </span>
        )}
      </div>
      <h3>{service.title}</h3>
      <p>{service.text}</p>
      {!compact && (
        <>
          <ul className="service-list">
            {service.deliverables.map((d) => (
              <li key={d}>{d}</li>
            ))}
          </ul>
          <p className="service-proof">{service.proof}</p>
        </>
      )}
    </article>
  )
}

export function ContactForm() {
  const [status, setStatus] = useState('idle')

  async function onSubmit(e) {
    e.preventDefault()
    const form = e.target
    const data = new FormData(form)

    // Honeypot: these fields are invisible to people, so anything filled in
    // came from a bot. Report success anyway — telling a bot it failed only
    // invites a retry with different values.
    if (data.get('company') || data.get('botcheck')) {
      form.reset()
      setStatus('sent')
      return
    }

    if (FORM_ACCESS_KEY) {
      data.set('access_key', FORM_ACCESS_KEY)
      data.set('subject', `Portfolio message from ${data.get('name')}`)
      data.set('from_name', 'Portfolio contact form')
      setStatus('sending')
      try {
        const res = await fetch(FORM_ENDPOINT, {
          method: 'POST',
          body: data,
          headers: { Accept: 'application/json' },
        })
        // Web3Forms returns 200 with {success:false} on a rejected send,
        // so the status code alone isn't enough.
        const json = await res.json().catch(() => ({}))
        const ok = res.ok && json.success !== false
        setStatus(ok ? 'sent' : 'error')
        if (ok) form.reset()
      } catch {
        setStatus('error')
      }
    } else {
      // No form service configured yet — open the visitor's email client.
      const subject = encodeURIComponent(`Portfolio message from ${data.get('name')}`)
      const body = encodeURIComponent(
        `${data.get('message')}\n\n— ${data.get('name')} (${data.get('email')})`,
      )
      window.location.href = `mailto:${IDENTITY.email}?subject=${subject}&body=${body}`
      setStatus('mailto')
    }
  }

  return (
    <form className="contact-form reveal" onSubmit={onSubmit}>
      <div className="form-row">
        <input name="name" type="text" placeholder="Your name" required />
        <input name="email" type="email" placeholder="Your email" required />
      </div>
      <textarea name="message" rows="5" placeholder="What should we build together?" required />
      {/* Honeypot — positioned off-screen and out of the tab order, so people
          never meet it. "company" catches generic bots; "botcheck" is the
          field Web3Forms filters on server-side. */}
      <div className="honeypot" aria-hidden="true">
        <label htmlFor="company">Company (leave this field empty)</label>
        <input id="company" name="company" type="text" tabIndex={-1} autoComplete="off" />
        <input name="botcheck" type="checkbox" tabIndex={-1} autoComplete="off" />
      </div>
      <button className="btn btn-primary" type="submit" disabled={status === 'sending'}>
        {status === 'sending' ? 'Sending…' : 'Send message'}
      </button>
      {status === 'sent' && <p className="form-note ok">Message sent — I’ll get back to you soon.</p>}
      {status === 'mailto' && (
        <p className="form-note ok">Opening your email app to finish sending…</p>
      )}
      {status === 'error' && (
        <p className="form-note err">
          Something went wrong — email me directly at {IDENTITY.email}.
        </p>
      )}
    </form>
  )
}

/** Circular portrait in a gradient ring with orbiting accent dots. */
export function Portrait() {
  const [hasPhoto, setHasPhoto] = useState(true)
  return (
    <div className="portrait-frame reveal">
      <div className="portrait-orbits" aria-hidden="true">
        <span className="orbit-dot od-1" />
        <span className="orbit-dot od-2" />
        <span className="orbit-dot od-3" />
      </div>
      <div className="portrait-clip">
        {hasPhoto ? (
          <img
            className="portrait"
            src={IDENTITY.portrait}
            alt={IDENTITY.name}
            onError={() => setHasPhoto(false)}
          />
        ) : (
          <div className="portrait portrait-fallback">{IDENTITY.initials}</div>
        )}
      </div>
    </div>
  )
}

/** Optional image slot: renders only when the file actually exists.
 *  Drop photos into public/photos/ to fill them. */
export function SlotImage({ src, alt, className = 'slot-photo', onLoad }) {
  const [ok, setOk] = useState(true)
  if (!src || !ok) return null
  return <img className={className} src={src} alt={alt} loading="lazy" onLoad={onLoad} onError={() => setOk(false)} />
}

/** Full-screen intro: the name assembles letter by letter, then sweeps away. */
export function IntroLoader() {
  const first = 'Samuel-David'
  const last = 'Nayreau'
  let i = 0
  const letter = (ch, cls) => (
    <span key={i} className={cls} style={{ animationDelay: `${0.12 + i++ * 0.045}s` }}>
      {ch === ' ' ? ' ' : ch}
    </span>
  )
  return (
    <div className="intro" aria-hidden="true">
      <div className="intro-inner">
        <p className="intro-name">
          {[...first].map((ch) => letter(ch, 'intro-letter'))}
          {letter(' ', 'intro-letter')}
          {[...last].map((ch) => letter(ch, 'intro-letter gold'))}
          <span className="intro-letter dot" style={{ animationDelay: `${0.12 + i * 0.045}s` }}>
            .
          </span>
        </p>
        <p className="intro-sub">{IDENTITY.role}</p>
        <span className="intro-underline" />
        <span className="intro-shimmer" />
      </div>
    </div>
  )
}
