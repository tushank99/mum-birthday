import React, { useEffect, useMemo, useState } from 'react'
import { useBirthday } from '../../birthday/BirthdayContext.jsx'
import { SCREEN_IDS, switchScreen } from '../../utils/screenFlow.js'
import { startBirthdayMusic } from '../../birthday/audioManager.js'

export default function Screen2BirthdayMoment() {
  const { setCurrentScreen } = useBirthday()
  const [showButton, setShowButton] = useState(false)
  const [garlandOk, setGarlandOk] = useState(true)

  const petals = useMemo(() => {
    const count = 55
    return Array.from({ length: count }, (_, index) => ({
      id: index,
      left: Math.random() * 100,
      duration: 3 + Math.random() * 3,
      delay: Math.random() * 2,
      size: 18 + Math.random() * 16,
      drift: -30 + Math.random() * 60,
    }))
  }, [])

  useEffect(() => {
    const t = setTimeout(() => setShowButton(true), 2000)
    return () => clearTimeout(t)
  }, [])

  const onLights = () => {
    startBirthdayMusic()
    document.body.classList.add('dark-mode')
    switchScreen(setCurrentScreen, SCREEN_IDS.SCREEN3, 500)
  }

  return (
    <div id="screen2" className="screen">
      <div className="garland-container" aria-hidden="true">
        {garlandOk ? (
          <img
            src="/assets/images/flower-garland.png"
            className="garland"
            alt="flower garland"
            onError={() => setGarlandOk(false)}
          />
        ) : (
          <div className="garland-fallback" />
        )}
      </div>

      <div className="flower-shower" aria-hidden="true">
        {petals.map((p) => (
          <div
            key={p.id}
            className="flower-petal"
            style={{
              left: `${p.left}%`,
              width: `${p.size}px`,
              height: `${p.size}px`,
              animationDuration: `${p.duration}s`,
              animationDelay: `${p.delay}s`,
              ['--drift']: `${p.drift}px`,
            }}
          />
        ))}
      </div>

      <button
        id="lightsBtn"
        type="button"
        className={`lights-button ${showButton ? 'is-visible' : ''}`}
        onClick={onLights}
        disabled={!showButton}
      >
        Turn the Lights On
      </button>
    </div>
  )
}