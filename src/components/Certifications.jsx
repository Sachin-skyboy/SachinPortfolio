import { CERTIFICATIONS } from '../data/portfolioData'
import { useReveal } from '../hooks/useReveal'

export function Certifications() {
  const [ref, isVisible] = useReveal()

  return (
    <section
      id="certifications"
      className="section"
      aria-labelledby="certifications-heading"
    >
      <div
        ref={ref}
        className={`container reveal${isVisible ? ' is-visible' : ''}`}
      >
        <div className="section-header">
          <p className="section-label">
            <span className="section-label-square" aria-hidden="true" />
            <span className="section-label-num">05</span>
            <span aria-hidden="true">/</span>
            <span>CERTIFICATIONS</span>
          </p>
          <h2 id="certifications-heading" className="section-heading">
            LEARNING &amp; <span className="section-heading-muted">CERTIFICATION.</span>
          </h2>
        </div>

        <div className="certs-grid">
          {CERTIFICATIONS.map((cert) => (
            <article key={cert.title} className="cert-card">
              <div className="cert-top">
                <span className="cert-num">{cert.number}</span>
                <span className="cert-year">{cert.year}</span>
              </div>
              <div className="cert-body">
                <h3 className="cert-title">{cert.title}</h3>
                <p className="cert-issuer">{cert.issuer}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
