import { useState } from 'react'
import { useReveal } from '../hooks/useReveal'
import {
  IconCalendar,
  IconClock,
  IconHomeWire,
  IconHourglass,
  IconInfo,
  IconSunrise,
} from './Icons'

const PUZZLE_ANSWER = 'TIME'
const LETTER_BANK = ['R', 'T', 'E', 'M', 'S', 'I', 'L', 'A', 'N', 'O', 'P', 'K']

function RoomRentalPreview() {
  const [view, setView] = useState('browse')

  return (
    <div className="project-visual">
      <div className="concept-stage">
        <div
          className="browser-frame"
          role="region"
          aria-label="Conceptual interface preview for Room Rental Website"
        >
          <div className="browser-topbar">
            <div className="browser-dots" aria-hidden="true">
              <span />
              <span />
              <span />
            </div>
            <span className="browser-label">
              concept-preview · room rental interface
            </span>
            <span className="browser-badge">CONCEPT</span>
          </div>

          <div className="rental-ui">
            <div className="rental-ui-header">
              <div className="rental-brand">
                <span className="rental-brand-name">Aurangabad Rooms</span>
                <span className="rental-brand-sub">Concept layout · Bihar</span>
              </div>
              <div
                className="rental-tabs"
                role="tablist"
                aria-label="Preview mode"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={view === 'browse'}
                  className={`rental-tab${view === 'browse' ? ' is-active' : ''}`}
                  onClick={() => setView('browse')}
                >
                  Browse Rooms
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={view === 'list'}
                  className={`rental-tab${view === 'list' ? ' is-active' : ''}`}
                  onClick={() => setView('list')}
                >
                  List a Space
                </button>
              </div>
            </div>

            {view === 'browse' ? (
              <>
                <div className="rental-search-bar" aria-hidden="true">
                  <span className="rental-search-placeholder">
                    Search locality in Aurangabad, Bihar…
                  </span>
                  <span className="rental-search-pill">Find</span>
                </div>

                <div className="rental-cards">
                  <div className="rental-card">
                    <div className="rental-card-thumb" aria-hidden="true">
                      <IconHomeWire size={24} />
                    </div>
                    <div className="rental-card-body">
                      <span className="rental-card-title">Sample Listing A</span>
                      <span className="rental-card-meta">
                        Locality placeholder · Aurangabad
                      </span>
                      <div className="rental-skeleton-row">
                        <span className="rental-tag">Single</span>
                        <span className="rental-tag">Concept</span>
                      </div>
                    </div>
                  </div>

                  <div className="rental-card">
                    <div className="rental-card-thumb" aria-hidden="true">
                      <IconHomeWire size={24} />
                    </div>
                    <div className="rental-card-body">
                      <span className="rental-card-title">Sample Listing B</span>
                      <span className="rental-card-meta">
                        Locality placeholder · Aurangabad
                      </span>
                      <div className="rental-skeleton-row">
                        <span className="rental-tag">Shared</span>
                        <span className="rental-tag">Concept</span>
                      </div>
                    </div>
                  </div>
                </div>
              </>
            ) : (
              <div className="rental-owner-form">
                <p className="rental-owner-heading">
                  Owner listing flow (wireframe concept)
                </p>
                <div className="rental-wire-field">
                  <span className="rental-wire-label">Property locality</span>
                  <div className="rental-wire-box">Area name placeholder</div>
                </div>
                <div className="rental-wire-row">
                  <div className="rental-wire-field">
                    <span className="rental-wire-label">Room type</span>
                    <div className="rental-wire-box">Single / Shared</div>
                  </div>
                  <div className="rental-wire-field">
                    <span className="rental-wire-label">Availability</span>
                    <div className="rental-wire-box">Status placeholder</div>
                  </div>
                </div>
                <p className="rental-wire-note">
                  Planned interface allowing owners to submit available room
                  details.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>

      <p className="project-visual-caption">
        <IconInfo size={14} />
        <span>
          Conceptual UI preview built from interface components — not a live
          screenshot. This project is currently in progress and not yet publicly
          launched.
        </span>
      </p>
    </div>
  )
}

function ImageInCommonPreview() {
  const [selectedIndices, setSelectedIndices] = useState([])

  const guess = selectedIndices.map((idx) => LETTER_BANK[idx]).join('')
  const isFull = selectedIndices.length === PUZZLE_ANSWER.length
  const isSolved = guess === PUZZLE_ANSWER

  const handlePickLetter = (bankIndex) => {
    if (isFull || selectedIndices.includes(bankIndex)) return
    setSelectedIndices((prev) => [...prev, bankIndex])
  }

  const handleRemoveSlot = (slotPosition) => {
    if (slotPosition >= selectedIndices.length) return
    setSelectedIndices((prev) => prev.filter((_, i) => i !== slotPosition))
  }

  const handleReset = () => setSelectedIndices([])

  const handleRevealExample = () => {
    const answerIndices = PUZZLE_ANSWER.split('').map((ch) =>
      LETTER_BANK.indexOf(ch)
    )
    setSelectedIndices(answerIndices)
  }

  return (
    <div className="project-visual">
      <div className="phone-stage">
        <div
          className="phone-shell"
          role="region"
          aria-label="Illustrative concept preview for Image In Common puzzle game"
        >
          <div className="phone-screen">
            <div className="phone-notch" aria-hidden="true" />

            <div className="phone-app-header">
              <span className="phone-app-title">Image In Common</span>
              <span className="phone-app-tag">CONCEPT</span>
            </div>

            <div className="puzzle-grid" aria-label="Four visual puzzle clues">
              <div className="puzzle-tile">
                <IconClock />
                <span className="puzzle-tile-label">Clock</span>
              </div>
              <div className="puzzle-tile">
                <IconHourglass />
                <span className="puzzle-tile-label">Hourglass</span>
              </div>
              <div className="puzzle-tile">
                <IconCalendar />
                <span className="puzzle-tile-label">Calendar</span>
              </div>
              <div className="puzzle-tile">
                <IconSunrise />
                <span className="puzzle-tile-label">Sunrise</span>
              </div>
            </div>

            <p className="puzzle-prompt">
              Find the word connecting all four clues
            </p>

            <div
              className="puzzle-slots"
              aria-label={`Answer slots: ${guess || 'empty'}`}
            >
              {Array.from({ length: PUZZLE_ANSWER.length }).map((_, slotIdx) => {
                const bankIdx = selectedIndices[slotIdx]
                const char = bankIdx !== undefined ? LETTER_BANK[bankIdx] : ''
                return (
                  <button
                    key={slotIdx}
                    type="button"
                    className={`puzzle-slot${char ? ' is-filled' : ''}${
                      isSolved ? ' is-solved' : ''
                    }`}
                    onClick={() => handleRemoveSlot(slotIdx)}
                    aria-label={
                      char
                        ? `Remove letter ${char}`
                        : `Empty slot ${slotIdx + 1}`
                    }
                  >
                    {char}
                  </button>
                )
              })}
            </div>

            <div className="puzzle-bank" aria-label="Letter choices">
              {LETTER_BANK.map((letter, idx) => {
                const used = selectedIndices.includes(idx)
                return (
                  <button
                    key={`${letter}-${idx}`}
                    type="button"
                    className="puzzle-key"
                    disabled={used || isFull}
                    onClick={() => handlePickLetter(idx)}
                  >
                    {letter}
                  </button>
                )
              })}
            </div>

            <div className="puzzle-controls">
              <span className="puzzle-status">
                {isSolved
                  ? 'Solved: TIME'
                  : isFull
                    ? 'Try another combo'
                    : 'Tap letters to try'}
              </span>
              {selectedIndices.length > 0 ? (
                <button
                  type="button"
                  className="puzzle-action-btn"
                  onClick={handleReset}
                >
                  Reset
                </button>
              ) : (
                <button
                  type="button"
                  className="puzzle-action-btn"
                  onClick={handleRevealExample}
                >
                  Show example
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      <p className="project-visual-caption">
        <IconInfo size={14} />
        <span>
          Illustrative concept mockup demonstrating the visual puzzle mechanic —
          not an actual screenshot from the published app.
        </span>
      </p>
    </div>
  )
}

export function Projects() {
  const [headerRef, headerVisible] = useReveal()
  const [p1Ref, p1Visible] = useReveal()
  const [p2Ref, p2Visible] = useReveal()

  return (
    <section
      id="projects"
      className="section"
      aria-labelledby="projects-heading"
    >
      <div className="container">
        <div
          ref={headerRef}
          className={`section-header reveal${headerVisible ? ' is-visible' : ''}`}
        >
          <p className="section-label">
            <span className="section-label-square" aria-hidden="true" />
            <span className="section-label-num">03</span>
            <span aria-hidden="true">/</span>
            <span>SELECTED WORK</span>
          </p>
          <h2 id="projects-heading" className="section-heading">
            THINGS <span className="section-heading-muted">I&apos;VE WORKED ON.</span>
          </h2>
        </div>

        <div className="projects-stack">
          {/* Project 01: Room Rental Website */}
          <article
            ref={p1Ref}
            className={`project-entry project-entry--media-left reveal${
              p1Visible ? ' is-visible' : ''
            }`}
          >
            <RoomRentalPreview />

            <div className="project-info">
              <div className="project-meta-top">
                <span className="project-num">01</span>
                <span className="project-category">WEB DEVELOPMENT</span>
                <span className="project-status project-status--progress">
                  <span className="project-status-dot" aria-hidden="true" />
                  IN PROGRESS
                </span>
              </div>

              <h3 className="project-title">Room Rental Website</h3>

              <p className="project-desc">
                Developing a platform designed to help people discover rental
                rooms while allowing property owners to list their available
                spaces.
              </p>

              <dl className="project-spec-list">
                <div className="project-spec-row">
                  <dt className="project-spec-label">STATUS</dt>
                  <dd className="project-spec-value">
                    Ongoing project (in development)
                  </dd>
                </div>
                <div className="project-spec-row">
                  <dt className="project-spec-label">FOCUS</dt>
                  <dd className="project-spec-value">
                    Room discovery and listing platform for the Aurangabad,
                    Bihar region
                  </dd>
                </div>
                <div className="project-spec-row">
                  <dt className="project-spec-label">STACK</dt>
                  <dd className="project-spec-value">HTML, CSS, JavaScript</dd>
                </div>
              </dl>
            </div>
          </article>

          {/* Project 02: Image In Common */}
          <article
            ref={p2Ref}
            className={`project-entry project-entry--media-right reveal${
              p2Visible ? ' is-visible' : ''
            }`}
          >
            <ImageInCommonPreview />

            <div className="project-info">
              <div className="project-meta-top">
                <span className="project-num">02</span>
                <span className="project-category">ANDROID PUZZLE GAME</span>
                <span className="project-status">
                  <span className="project-status-dot" aria-hidden="true" />
                  PUBLISHED
                </span>
              </div>

              <h3 className="project-title">Image In Common</h3>

              <p className="project-desc">
                A visual puzzle game that challenges players to identify common
                elements among different sets of images — independently planned,
                assembled, and taken through publication.
              </p>

              <dl className="project-spec-list">
                <div className="project-spec-row">
                  <dt className="project-spec-label">PLATFORM</dt>
                  <dd className="project-spec-value">
                    QuickAppNinja (no-code game builder)
                  </dd>
                </div>
                <div className="project-spec-row">
                  <dt className="project-spec-label">PUBLISHED ON</dt>
                  <dd className="project-spec-value">Indus Mobile Store</dd>
                </div>
                <div className="project-spec-row">
                  <dt className="project-spec-label">HIGHLIGHT</dt>
                  <dd className="project-spec-value">
                    Demonstrates visual thinking and independent execution from
                    idea to store publication
                  </dd>
                </div>
              </dl>
            </div>
          </article>
        </div>
      </div>
    </section>
  )
}
