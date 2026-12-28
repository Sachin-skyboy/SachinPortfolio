import {
  PRIMARY_SKILL_CATEGORY,
  SECONDARY_SKILL_CATEGORIES,
} from '../data/portfolioData'
import { useReveal } from '../hooks/useReveal'

export function Skills() {
  const [ref, isVisible] = useReveal()

  return (
    <section
      id="skills"
      className="section"
      aria-labelledby="skills-heading"
    >
      <div
        ref={ref}
        className={`container reveal${isVisible ? ' is-visible' : ''}`}
      >
        <div className="section-header">
          <p className="section-label">
            <span className="section-label-square" aria-hidden="true" />
            <span className="section-label-num">02</span>
            <span aria-hidden="true">/</span>
            <span>EXPERTISE</span>
          </p>
          <h2 id="skills-heading" className="section-heading">
            TOOLS <span className="section-heading-muted">I WORK WITH.</span>
          </h2>
        </div>

        <div className="skills-layout">
          {/* Primary Visual Emphasis: Frontend Development */}
          <article className="skill-primary">
            <div className="skill-cat-meta">
              <p className="skill-cat-tag">
                <span className="section-label-square" aria-hidden="true" />
                {PRIMARY_SKILL_CATEGORY.label}
              </p>
              <h3 className="skill-cat-title">
                {PRIMARY_SKILL_CATEGORY.title}
              </h3>
              <p className="skill-cat-desc">
                {PRIMARY_SKILL_CATEGORY.description}
              </p>
            </div>

            <ul className="skill-primary-list">
              {PRIMARY_SKILL_CATEGORY.items.map((item) => (
                <li key={item.name} className="skill-primary-item">
                  <span className="skill-primary-name">{item.name}</span>
                  <span className="skill-primary-note">{item.note}</span>
                </li>
              ))}
            </ul>
          </article>

          {/* Secondary Categories */}
          <div className="skills-secondary-grid">
            {SECONDARY_SKILL_CATEGORIES.map((category) => (
              <article key={category.title} className="skill-cell">
                <div className="skill-cat-meta">
                  <p className="skill-cat-tag skill-cat-tag--muted">
                    {category.label}
                  </p>
                  <h3 className="skill-cell-title">{category.title}</h3>
                  <p className="skill-cell-desc">{category.description}</p>
                </div>

                {category.type === 'detailed' ? (
                  <ul className="skill-list">
                    {category.items.map((item) => (
                      <li key={item.name} className="skill-list-row">
                        <div className="skill-list-head">
                          <span className="skill-list-name">{item.name}</span>
                          <span
                            className={`skill-list-badge${
                              item.learning ? ' skill-list-badge--learning' : ''
                            }`}
                          >
                            {item.badge}
                          </span>
                        </div>
                        <p className="skill-list-detail">{item.detail}</p>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <ul className="skill-inline-items">
                    {category.items.map((item) => (
                      <li key={item} className="skill-chip">
                        {item}
                      </li>
                    ))}
                  </ul>
                )}
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
