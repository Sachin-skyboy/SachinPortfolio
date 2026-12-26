import { NAV_ITEMS, PROFILE } from '../data/portfolioData'

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-top">
          <div className="footer-brand">
            <a href="#home" className="wordmark">
              {PROFILE.wordmark}
              <span className="wordmark-dot" aria-hidden="true">
                .
              </span>
            </a>
            <p className="footer-tagline">{PROFILE.tagline}</p>
          </div>

          <div className="footer-columns">
            <div>
              <h2 className="footer-col-title">NAVIGATION</h2>
              <ul className="footer-link-list">
                {NAV_ITEMS.map((item) => (
                  <li key={item.id}>
                    <a href={`#${item.id}`} className="editorial-link">
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="footer-col-title">CONNECT</h2>
              <ul className="footer-link-list">
                <li>
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="editorial-link"
                  >
                    {PROFILE.email}
                  </a>
                </li>
                <li>
                  <a
                    href={`tel:${PROFILE.phoneHref}`}
                    className="editorial-link"
                  >
                    {PROFILE.phoneDisplay}
                  </a>
                </li>
                <li>
                  <a
                    href={PROFILE.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="editorial-link"
                  >
                    LinkedIn
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© 2026 {PROFILE.name}. All rights reserved.</p>
          <p>{PROFILE.location}</p>
        </div>
      </div>
    </footer>
  )
}
