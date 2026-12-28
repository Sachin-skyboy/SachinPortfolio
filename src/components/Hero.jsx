import portraitImg from '../assets/sachin-hero-cutout.png'
import { PROFILE } from '../data/portfolioData'

export function Hero() {
  return (
    <section id="home" className="hero" aria-labelledby="hero-heading">
      <div className="container hero-stage">
        <div className="hero-copy">
          <p className="hero-role">
            <span className="hero-role-square" aria-hidden="true" />
            <span>Frontend Developer &amp; SEO</span>
          </p>

          <h1 id="hero-heading" className="hero-headline">
            BUILDING{' '}
            <span className="hero-headline-muted">
              USEFUL
              <br />
              THINGS FOR THE
              <br />
              DIGITAL WORLD
            </span>
          </h1>

          <p className="hero-subline">{PROFILE.lead}</p>

          <div className="hero-meta-inline">
            <span>{PROFILE.status}</span>
            <span className="hero-meta-dot" aria-hidden="true">•</span>
            <span>{PROFILE.location}</span>
          </div>
        </div>

        <div className="hero-portrait-wrap">
          <div className="hero-orb" aria-hidden="true" />
          <img
            src={portraitImg}
            alt="Portrait of Sachin Kumar wearing a black button-down shirt and smartwatch"
            className="hero-portrait-img"
            width={900}
            height={925}
            loading="eager"
            fetchPriority="high"
            decoding="async"
          />
        </div>

        <a href="#projects" className="hero-circle-cta">
          Explore
          <br />
          My Work
        </a>
      </div>

      <div className="hero-mega-name-wrap" aria-hidden="true">
        <div className="hero-mega-fade" />
        <p className="hero-mega-name">SACHIN KUMAR</p>
      </div>
    </section>
  )
}
