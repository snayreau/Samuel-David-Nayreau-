import { useState } from 'react'
import { Kicker, SlotImage, useReveal } from '../components.jsx'
import { CERTIFICATIONS, EDUCATION, STORY, TIMELINE } from '../content.js'

/** Photo gallery that only appears once at least one image exists in
 *  public/photos/ (gallery-1.jpg … gallery-4.jpg). */
function Gallery() {
  const [count, setCount] = useState(0)
  return (
    <section className="section" style={count === 0 ? { display: 'none' } : undefined}>
      <Kicker>Moments</Kicker>
      <h2 className="section-heading reveal">In the field.</h2>
      <div className="gallery-grid">
        {[1, 2, 3, 4].map((n) => (
          <SlotImage
            key={n}
            src={`/photos/gallery-${n}.jpg`}
            alt={`Gallery photo ${n}`}
            className="gallery-photo"
            onLoad={() => setCount((c) => c + 1)}
          />
        ))}
      </div>
    </section>
  )
}

export default function About() {
  useReveal()
  return (
    <>
      <section className="section page-head">
        <Kicker>About</Kicker>
        <h1 className="section-heading reveal">The ecosystem is the work.</h1>
        <div className="story-grid">
          {STORY.map((p, i) => (
            <p key={i} className="story-para reveal">
              {p}
            </p>
          ))}
        </div>
      </section>

      <Gallery />

      <section className="section">
        <Kicker>The journey</Kicker>
        <h2 className="section-heading reveal">How I got here.</h2>
        <div className="timeline">
          {TIMELINE.map((t) => (
            <div key={t.year} className="timeline-item reveal">
              <div className="timeline-year">{t.year}</div>
              <div className="timeline-text">{t.text}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="section">
        <Kicker>Education & certifications</Kicker>
        <h2 className="section-heading reveal">Always a student.</h2>
        <div className="edu-grid">
          <div className="edu-col reveal">
            <h3 className="edu-col-title">Education</h3>
            {EDUCATION.map((e) => (
              <div key={e.name} className="edu-item">
                <strong>{e.name}</strong>
                <span>
                  {e.org} · {e.note}
                </span>
              </div>
            ))}
          </div>
          <div className="edu-col reveal">
            <h3 className="edu-col-title">Certifications</h3>
            {CERTIFICATIONS.map((c) => (
              <div key={c.name} className="edu-item" style={{ '--brand': c.color }}>
                <strong>
                  <span className="cert-dot" />
                  {c.name}
                </strong>
                <span>
                  {c.org} · {c.note}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
