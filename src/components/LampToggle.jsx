import { useEffect, useRef, useState } from 'react'

export function LampToggle({ theme, onToggle }) {
  const [swingKey, setSwingKey] = useState(0)
  const [isPulling, setIsPulling] = useState(false)
  const [isSwinging, setIsSwinging] = useState(false)
  const [showHint, setShowHint] = useState(false)
  const pullTimerRef = useRef(null)
  const swingTimerRef = useRef(null)

  useEffect(() => {
    const hintStart = window.setTimeout(() => setShowHint(true), 900)
    const hintEnd = window.setTimeout(() => setShowHint(false), 4400)
    return () => {
      window.clearTimeout(hintStart)
      window.clearTimeout(hintEnd)
    }
  }, [])

  useEffect(() => {
    return () => {
      if (pullTimerRef.current) window.clearTimeout(pullTimerRef.current)
      if (swingTimerRef.current) window.clearTimeout(swingTimerRef.current)
    }
  }, [])

  const handlePull = () => {
    setShowHint(false)
    setIsPulling(false)
    setIsSwinging(false)
    setSwingKey((k) => k + 1)

    // Trigger animations on next frame so rapid pulls replay smoothly
    window.requestAnimationFrame(() => {
      setIsPulling(true)
      setIsSwinging(true)
    })

    // Switch theme right as the string hits peak pull
    window.setTimeout(() => {
      onToggle()
    }, 120)

    if (pullTimerRef.current) window.clearTimeout(pullTimerRef.current)
    if (swingTimerRef.current) window.clearTimeout(swingTimerRef.current)

    pullTimerRef.current = window.setTimeout(() => setIsPulling(false), 480)
    swingTimerRef.current = window.setTimeout(() => setIsSwinging(false), 1480)
  }

  const isLight = theme === 'light'
  const label = isLight
    ? 'Pull lamp string to switch to dark mode'
    : 'Pull lamp string to switch to light mode'

  return (
    <>
      <div className="lamp-ambient-glow" aria-hidden="true" />
      <div className={`lamp-fixture${showHint ? ' show-hint' : ''}`}>
        <div className="lamp-mount" aria-hidden="true" />

        <div
          key={swingKey}
          className={`lamp-swing-wrapper${isSwinging ? ' is-swinging' : ''}${
            isPulling ? ' is-pulling' : ''
          }`}
        >
          <button
            type="button"
            className="lamp-button"
            onClick={handlePull}
            aria-label={label}
            aria-pressed={isLight}
            title={isLight ? 'Pull for Dark Mode' : 'Pull for Light Mode'}
          >
            <svg
              className="lamp-svg"
              viewBox="0 0 54 158"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <defs>
                <radialGradient id="lampGlowGrad" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#FFE082" stopOpacity="0.9" />
                  <stop offset="45%" stopColor="#FFB74D" stopOpacity="0.32" />
                  <stop offset="100%" stopColor="#FFB74D" stopOpacity="0" />
                </radialGradient>
              </defs>

              {/* Soft warm bulb halo when Light Mode is ON */}
              <circle
                className="lamp-halo"
                cx="25"
                cy="74"
                r="26"
                fill="url(#lampGlowGrad)"
              />

              {/* Hanging ceiling cord */}
              <line
                className="lamp-cord-line"
                x1="25"
                y1="0"
                x2="25"
                y2="39"
                strokeWidth="1.6"
              />

              {/* Pendant socket assembly */}
              <rect
                className="lamp-socket-body"
                x="19"
                y="38"
                width="12"
                height="9"
                rx="1.5"
                strokeWidth="1"
              />
              <rect
                className="lamp-socket-body"
                x="16.5"
                y="46.5"
                width="17"
                height="9.5"
                rx="1.5"
                strokeWidth="1"
              />
              <line
                className="lamp-socket-body"
                x1="18"
                y1="51.2"
                x2="32"
                y2="51.2"
                strokeWidth="0.9"
              />

              {/* Edison glass bulb */}
              <path
                className="lamp-glass"
                d="M17.5 56 C17.5 60 11 64.5 11 72.5 C11 81 17 87.5 25 87.5 C33 87.5 39 81 39 72.5 C39 64.5 32.5 60 32.5 56 Z"
                strokeWidth="1.3"
              />

              {/* Inner tungsten filament */}
              <path
                className="lamp-filament"
                d="M21 56 V66 C21 69 22.8 71.5 23.4 73.5 C24 75.5 26 75.5 26.6 73.5 C27.2 71.5 29 69 29 66 V56"
                strokeWidth="1.35"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                className="lamp-filament"
                d="M22.2 68.5 L23.6 66 L25 68.5 L26.4 66 L27.8 68.5"
                strokeWidth="1.15"
                strokeLinecap="round"
                strokeLinejoin="round"
              />

              {/* Pull-string chain & weighted bead knob */}
              <g className="lamp-pull-group">
                <line
                  className="lamp-pull-string"
                  x1="33.5"
                  y1="52"
                  x2="39.5"
                  y2="112"
                  strokeWidth="1.25"
                  strokeDasharray="2.5 2"
                />
                {/* Little connector ring */}
                <circle
                  className="lamp-cord-line"
                  cx="39.5"
                  cy="113"
                  r="2.1"
                  fill="none"
                  strokeWidth="1.2"
                />
                {/* Terracotta pull handle */}
                <rect
                  className="lamp-pull-bead"
                  x="35.5"
                  y="115"
                  width="8"
                  height="13"
                  rx="4"
                />
                <circle cx="38" cy="119" r="1.1" fill="#FFFFFF" opacity="0.5" />
              </g>
            </svg>

            <span className="lamp-tooltip">
              {isLight ? 'Pull: Lights Off' : 'Pull: Lights On'}
            </span>
          </button>
        </div>
      </div>
    </>
  )
}
