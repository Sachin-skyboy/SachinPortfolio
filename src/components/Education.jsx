import { EDUCATION } from '../data/portfolioData'
import { useReveal } from '../hooks/useReveal'

export function Education() {
  const [ref, isVisible] = useReveal()

  return (
    <section
      id="education"
      className="section"
      aria-labelledby="education-heading"
    >
      <div
        ref={ref}
        className={`container reveal${isVisible ? ' is-visible' : ''}`}
      >
        <div className="section-header">
          <p className="section-label">
            <span className="section-label-square" aria-hidden="true" />
            <span className="section-label-num">04</span>
            <span aria-hidden="true">/</span>
            <span>EDUCATION</span>
          </p>
          <h2 id="education-heading" className="section-heading">
            MY ACADEMIC <span className="section-heading-muted">BACKGROUND.</span>
          </h2>
        </div>

        <ol className="timeline">
          {EDUCATION.map((entry) => (
            <li key={entry.degree} className="timeline-item">
              <div className="timeline-year-col">
                <span
                  className={`timeline-marker${
                    entry.latest ? ' timeline-marker--latest' : ''
                  }`}
                  aria-hidden="true"
                />
                <span>{entry.year}</span>
              </div>

              <div className="timeline-body">
                <h3 className="timeline-degree">{entry.degree}</h3>
                <p className="timeline-institution">{entry.institution}</p>
                <p className="timeline-meta">{entry.details}</p>
              </div>

              <div className="timeline-score-col">
                <span className="timeline-score-value">
                  {entry.percentage}
                </span>
                <span className="timeline-score-label">PERCENTAGE</span>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
