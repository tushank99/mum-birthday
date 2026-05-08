import React, { useEffect, useMemo, useRef, useState } from 'react'
import { useBirthday } from '../../birthday/BirthdayContext.jsx'

const CANDLE_COUNT = 5

export default function Screen3Placeholder() {
  const { setCurrentScreen } = useBirthday()

  const [lit, setLit] = useState(() => new Array(CANDLE_COUNT).fill(false))
  const [blown, setBlown] = useState(() => new Array(CANDLE_COUNT).fill(false))
  const [showBlow, setShowBlow] = useState(false)
  const [blowStarted, setBlowStarted] = useState(false)
  const [ribbonOk, setRibbonOk] = useState(true)

  const audioRef = useRef(null)
  const timersRef = useRef([])

  const candleIds = useMemo(() => Array.from({ length: CANDLE_COUNT }, (_, i) => i + 1), [])

  useEffect(() => {
    // Ensure screen3 is in "dark mode" context
    document.body.classList.add('dark-mode')

    const startLight = setTimeout(() => {
      candleIds.forEach((_, index) => {
        timersRef.current.push(
          setTimeout(() => {
            setLit((prev) => {
              const next = [...prev]
              next[index] = true
              return next
            })
          }, index * 200),
        )
      })

      // Show blow button after candles light
      timersRef.current.push(
        setTimeout(() => {
          setShowBlow(true)
        }, 1000 + candleIds.length * 200),
      )
    }, 2000)

    timersRef.current.push(startLight)

    return () => {
      timersRef.current.forEach((t) => clearTimeout(t))
      timersRef.current = []
    }
  }, [candleIds])

  const blow = () => {
    if (blowStarted) return
    setBlowStarted(true)
    setShowBlow(false)

    try {
      const playPromise = audioRef.current?.play()
      if (playPromise && typeof playPromise.catch === 'function') {
        playPromise.catch(() => {})
      }
    } catch {
      // ignore autoplay errors; user can add/adjust audio later
    }

    timersRef.current.push(
      setTimeout(() => {
        candleIds.forEach((_, index) => {
          timersRef.current.push(
            setTimeout(() => {
              setBlown((prev) => {
                const next = [...prev]
                next[index] = true
                return next
              })
              setLit((prev) => {
                const next = [...prev]
                next[index] = false
                return next
              })
            }, index * 150),
          )
        })

        timersRef.current.push(
          setTimeout(() => {
            setCurrentScreen(4)
          }, 3000),
        )
      }, 2000),
    )
  }

  return (
    <div id="screen3" className="screen">
      <div className="ribbon-container" aria-hidden="true">
        {ribbonOk ? (
          <img
            src="/assets/images/birthday-ribbon.png"
            className="birthday-ribbon"
            alt="Happy Birthday"
            onError={() => setRibbonOk(false)}
          />
        ) : (
          <div className="birthday-ribbon-fallback">Happy Birthday</div>
        )}
      </div>

      <div className="cake-container">
        <div className="candles" aria-hidden="true">
          {candleIds.map((id, index) => (
            <div
              key={id}
              className={`candle ${lit[index] ? 'lit' : ''} ${blown[index] ? 'blown' : ''}`}
              data-candle={id}
            >
              <div className="flame" />
              <div className="wick" />
            </div>
          ))}
        </div>

        <div className="cake" aria-hidden="true">
          <div className="cake-layer layer-top" />
          <div className="cake-layer layer-middle" />
          <div className="cake-layer layer-bottom" />
          <div className="cake-frosting" />
          <div className="cake-sprinkles" />
        </div>
      </div>

      <button
        id="blowBtn"
        type="button"
        className={`blow-button ${showBlow ? 'is-visible' : 'hidden'}`}
        onClick={blow}
        disabled={!showBlow}
      >
        Blow the Candles
      </button>

      <audio ref={audioRef} id="birthdaySong" src="/assets/audio/happy-birthday.mp3" />
    </div>
  )
}

