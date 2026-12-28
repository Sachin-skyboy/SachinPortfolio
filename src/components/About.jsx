import { ABOUT } from '../data/portfolioData'
import { useReveal } from '../hooks/useReveal'

export function About() {
  const [ref, isVisible] = useReveal()

  return (
    <section
      id="about"
      className="section"
      aria-labelledby="about-heading"
    >
      <div
        ref={ref}
        className={`container reveal${isVisible ? ' is-visible' : ''}`}
      >
        <div className="about-grid">
          <div className="about-left">
            <div className="section-header" style={{ marginBottom: 0 }}>
              <p className="section-label">
                <span className="section-label-square" aria-hidden="true" />
                <span className="section-label-num">01</span>
                <span aria-hidden="true">/</span>
                <span>ABOUT</span>
              </p>
              <h2 id="about-heading" className="section-heading">
                A LITTLE <span className="section-heading-muted">ABOUT ME.</span>
              </h2>
            </div>

            <p className="about-statement">{ABOUT.statement}</p>
          </div>

          <div className="about-right">
            <div className="about-prose">
              {ABOUT.paragraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            <dl className="facts-grid" aria-label="Personal summary">
              {ABOUT.facts.map((fact) => (
                <div key={fact.label} className="fact-cell">
                  <dt className="fact-label">{fact.label}</dt>
                  <dd className="fact-value">{fact.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  )
}
