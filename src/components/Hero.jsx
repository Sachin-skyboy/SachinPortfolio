import portraitImg from '../assets/sachin-portrait-cutout.png'
import { PROFILE } from '../data/portfolioData'
import { IconArrowDown, IconArrowUpRight, IconGraduation, IconMapPin } from './Icons'

export function Hero() {
  return (
    <section id="home" className="hero" aria-labelledby="hero-heading">
      <div className="container hero-grid">
        <div className="hero-content">
          <div className="hero-eyebrow-row">
            <p className="hero-eyebrow">{PROFILE.eyebrow}</p>
            <p className="hero-status">
              <span className="hero-status-dot" aria-hidden="true" />
              {PROFILE.status}
            </p>
          </div>

          <h1 id="hero-heading" className="hero-title">
            {PROFILE.headline}
          </h1>

          <p className="hero-lead">{PROFILE.lead}</p>

          <div className="hero-actions">
            <a href="#projects" className="btn btn-primary">
              Explore My Work
              <IconArrowDown size={15} />
            </a>
            <a href="#contact" className="btn btn-secondary">
              Get In Touch
              <IconArrowUpRight size={15} />
            </a>
          </div>

          <div className="hero-meta-bar">
            <span className="hero-meta-item">
              <IconMapPin size={15} />
              {PROFILE.location}
            </span>
            <span className="hero-meta-item">
              <IconGraduation size={15} />
              Frontend · SEO · Digital Design
            </span>
          </div>
        </div>

        <div className="hero-portrait-column">
          <figure className="portrait-frame">
            <div className="portrait-stage">
              <span className="portrait-offset-border" aria-hidden="true" />
              <div className="portrait-media">
                <span className="portrait-accent-bar" aria-hidden="true" />
                <img
                  src={portraitImg}
                  alt="Editorial studio portrait of Sachin Kumar wearing a dark blazer and light blue collared shirt"
                  className="portrait-img"
                  width={780}
                  height={1042}
                  loading="eager"
                  fetchPriority="high"
                  decoding="async"
                />
                <span className="portrait-grain" aria-hidden="true" />
                <span className="portrait-vignette" aria-hidden="true" />
              </div>
            </div>
            <figcaption className="portrait-caption">
              <span className="portrait-caption-name">
                <span className="portrait-caption-dot" aria-hidden="true" />
                {PROFILE.name}
              </span>
              <span className="portrait-caption-role">{PROFILE.location}</span>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  )
}
