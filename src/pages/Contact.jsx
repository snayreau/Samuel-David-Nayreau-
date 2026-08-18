import { ContactForm, Kicker, useReveal } from '../components.jsx'
import { IDENTITY } from '../content.js'

export default function Contact() {
  useReveal()
  return (
    <section className="section page-head">
      <Kicker>Let’s connect</Kicker>
      <h1 className="section-heading reveal">Build the next chapter with me.</h1>
      <p className="contact-lede reveal">
        Whether it’s a program to design, a partnership to forge, or a hard problem AI and
        data can crack — I’d love to hear from you.
      </p>
      <p className="contact-open reveal">{IDENTITY.openTo}</p>
      <div className="contact-links reveal">
        <a className="btn btn-ghost" href={`mailto:${IDENTITY.email}`}>
          {IDENTITY.email}
        </a>
        <a className="btn btn-ghost" href={IDENTITY.linkedin} target="_blank" rel="noreferrer">
          LinkedIn ↗
        </a>
      </div>
      <ContactForm />
    </section>
  )
}
