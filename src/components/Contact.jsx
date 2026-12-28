import { useState } from 'react'
import { PROFILE } from '../data/portfolioData'
import { useReveal } from '../hooks/useReveal'
import { IconArrowUpRight, IconCheck, IconCopy } from './Icons'

const INITIAL_FORM = {
  name: '',
  email: '',
  subject: '',
  message: '',
}

function buildMailtoHref(values) {
  const subject = values.subject.trim()
  const bodyLines = [
    values.message.trim(),
    '',
    '—',
    `From: ${values.name.trim()}`,
    `Reply email: ${values.email.trim()}`,
  ]
  const params = new URLSearchParams({
    subject,
    body: bodyLines.join('\n'),
  })
  return `mailto:${PROFILE.email}?${params.toString().replace(/\+/g, '%20')}`
}

function validateForm(values) {
  const errors = {}
  if (!values.name.trim()) {
    errors.name = 'Please enter your name.'
  }
  const email = values.email.trim()
  if (!email) {
    errors.email = 'Please enter your email address.'
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.email = 'Please enter a valid email address.'
  }
  if (!values.subject.trim()) {
    errors.subject = 'Please enter a subject.'
  }
  if (values.message.trim().length < 10) {
    errors.message = 'Please write a brief message (at least 10 characters).'
  }
  return errors
}

export function Contact() {
  const [ref, isVisible] = useReveal()
  const [form, setForm] = useState(INITIAL_FORM)
  const [errors, setErrors] = useState({})
  const [emailCopied, setEmailCopied] = useState(false)
  const [draftState, setDraftState] = useState(null)
  const [draftCopied, setDraftCopied] = useState(false)

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email)
      setEmailCopied(true)
      window.setTimeout(() => setEmailCopied(false), 2200)
    } catch {
      setEmailCopied(false)
    }
  }

  const handleChange = (event) => {
    const { name, value } = event.target
    setForm((prev) => ({ ...prev, [name]: value }))
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }))
    }
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    const validationErrors = validateForm(form)
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors)
      return
    }

    const mailtoHref = buildMailtoHref(form)
    const plainTextDraft = `To: ${PROFILE.email}\nSubject: ${form.subject.trim()}\n\n${form.message.trim()}\n\n—\nFrom: ${form.name.trim()} (${form.email.trim()})`

    setDraftState({ mailtoHref, plainTextDraft })
    setDraftCopied(false)

    // Open the user's configured email client with a pre-filled draft
    const anchor = document.createElement('a')
    anchor.href = mailtoHref
    anchor.style.display = 'none'
    document.body.appendChild(anchor)
    anchor.click()
    document.body.removeChild(anchor)
  }

  const handleCopyDraft = async () => {
    if (!draftState) return
    try {
      await navigator.clipboard.writeText(draftState.plainTextDraft)
      setDraftCopied(true)
      window.setTimeout(() => setDraftCopied(false), 2200)
    } catch {
      setDraftCopied(false)
    }
  }

  return (
    <section
      id="contact"
      className="section"
      aria-labelledby="contact-heading"
    >
      <div
        ref={ref}
        className={`container reveal${isVisible ? ' is-visible' : ''}`}
      >
        <div className="contact-grid">
          <div className="contact-left">
            <div className="section-header" style={{ marginBottom: 0 }}>
              <p className="section-label">
                <span className="section-label-square" aria-hidden="true" />
                <span className="section-label-num">06</span>
                <span aria-hidden="true">/</span>
                <span>CONTACT</span>
              </p>
              <h2 id="contact-heading" className="section-heading">
                HAVE SOMETHING <span className="section-heading-muted">IN MIND?</span>
              </h2>
            </div>

            <p className="contact-lead">
              I&apos;m always interested in connecting with people, discussing
              ideas, and exploring opportunities to create something meaningful.
            </p>

            <ul className="contact-list" aria-label="Direct contact details">
              <li className="contact-row">
                <div className="contact-row-main">
                  <span className="contact-row-label">EMAIL</span>
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="contact-row-value"
                  >
                    {PROFILE.email}
                  </a>
                </div>
                <div className="contact-row-actions">
                  <button
                    type="button"
                    className="icon-btn"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                  >
                    {emailCopied ? <IconCheck size={14} /> : <IconCopy size={14} />}
                    <span>{emailCopied ? 'Copied' : 'Copy'}</span>
                  </button>
                </div>
              </li>

              <li className="contact-row">
                <div className="contact-row-main">
                  <span className="contact-row-label">PHONE</span>
                  <a
                    href={`tel:${PROFILE.phoneHref}`}
                    className="contact-row-value"
                  >
                    {PROFILE.phoneDisplay}
                  </a>
                </div>
                <div className="contact-row-actions">
                  <a
                    href={`tel:${PROFILE.phoneHref}`}
                    className="icon-btn"
                    aria-label={`Call ${PROFILE.phoneDisplay}`}
                  >
                    Call
                    <IconArrowUpRight size={13} />
                  </a>
                </div>
              </li>

              <li className="contact-row">
                <div className="contact-row-main">
                  <span className="contact-row-label">LINKEDIN</span>
                  <a
                    href={PROFILE.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="contact-row-value"
                  >
                    {PROFILE.linkedinLabel}
                  </a>
                </div>
                <div className="contact-row-actions">
                  <a
                    href={PROFILE.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="icon-btn"
                    aria-label="Open LinkedIn profile in a new tab"
                  >
                    Open
                    <IconArrowUpRight size={13} />
                  </a>
                </div>
              </li>
            </ul>
          </div>

          <div className="contact-form-panel">
            <div className="form-intro">
              <h3 className="form-title">Compose an email draft</h3>
              <p className="form-note">
                This site does not send messages through a backend server.
                Submitting prepares a pre-filled email draft in your default
                mail app.
              </p>
            </div>

            <form
              className="contact-form"
              onSubmit={handleSubmit}
              noValidate
            >
              <div className="form-row-2">
                <div className="field">
                  <label htmlFor="contact-name" className="field-label">
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    className="field-input"
                    placeholder="Your name"
                    value={form.name}
                    onChange={handleChange}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'error-name' : undefined}
                  />
                  {errors.name && (
                    <p id="error-name" className="field-error" role="alert">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div className="field">
                  <label htmlFor="contact-email" className="field-label">
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    className="field-input"
                    placeholder="you@example.com"
                    value={form.email}
                    onChange={handleChange}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'error-email' : undefined}
                  />
                  {errors.email && (
                    <p id="error-email" className="field-error" role="alert">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div className="field">
                <label htmlFor="contact-subject" className="field-label">
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  className="field-input"
                  placeholder="What would you like to discuss?"
                  value={form.subject}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.subject)}
                  aria-describedby={errors.subject ? 'error-subject' : undefined}
                />
                {errors.subject && (
                  <p id="error-subject" className="field-error" role="alert">
                    {errors.subject}
                  </p>
                )}
              </div>

              <div className="field">
                <label htmlFor="contact-message" className="field-label">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  className="field-textarea"
                  placeholder="Write a short note..."
                  value={form.message}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'error-message' : undefined}
                />
                {errors.message && (
                  <p id="error-message" className="field-error" role="alert">
                    {errors.message}
                  </p>
                )}
              </div>

              {draftState && (
                <div className="form-draft-notice" role="status">
                  <p>
                    <strong>Email draft prepared.</strong> Your email client was
                    prompted to open with your message addressed to{' '}
                    {PROFILE.email}. Please send it from there — nothing is
                    stored or transmitted directly by this website.
                  </p>
                  <div className="form-draft-actions">
                    <a
                      href={draftState.mailtoHref}
                      className="icon-btn"
                    >
                      Open mail app
                      <IconArrowUpRight size={13} />
                    </a>
                    <button
                      type="button"
                      className="icon-btn"
                      onClick={handleCopyDraft}
                    >
                      {draftCopied ? (
                        <IconCheck size={13} />
                      ) : (
                        <IconCopy size={13} />
                      )}
                      {draftCopied ? 'Draft copied' : 'Copy draft text'}
                    </button>
                  </div>
                </div>
              )}

              <div className="form-submit-row">
                <button type="submit" className="btn-primary">
                  Open Email Draft
                  <IconArrowUpRight size={15} />
                </button>
                <span className="form-note">Direct: {PROFILE.email}</span>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
