import React, { useEffect, useRef, useState } from 'react'
import { useBirthday } from '../../birthday/BirthdayContext.jsx'
import { SCREEN_IDS, switchScreen } from '../../utils/screenFlow.js'

export default function Screen1Countdown() {
  const { setCurrentScreen } = useBirthday()

  const [countdown, setCountdown] = useState(10)
  const [timerHidden, setTimerHidden] = useState(false)
  const [heartActive, setHeartActive] = useState(false)

  const intervalRef = useRef(null)
  const timeoutsRef = useRef([])
  const cleanupFnsRef = useRef([])

  useEffect(() => {
    intervalRef.current = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 0) return 0
        return prev - 1
      })
    }, 1000)

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current)
      timeoutsRef.current.forEach((t) => clearTimeout(t))
      cleanupFnsRef.current.forEach((fn) => fn())
      timeoutsRef.current = []
      cleanupFnsRef.current = []
    }
  }, [])

  useEffect(() => {
    if (countdown !== 0) return

    if (intervalRef.current) {
      clearInterval(intervalRef.current)
      intervalRef.current = null
    }

    setTimerHidden(true)
    setHeartActive(true)

    // After heart rise (2s) + pop (0.5s), move to screen 2.
    const cancelSwitch = switchScreen(setCurrentScreen, SCREEN_IDS.SCREEN2, 2500)
    cleanupFnsRef.current.push(cancelSwitch)
  }, [countdown, setCurrentScreen])

  return (
    <div id="screen1" className="screen screen1 active">
      <div className={`timer-container ${timerHidden ? 'is-hidden' : ''}`}>
        <h1 className="timer-text-top">something special is coming up</h1>
        <div className="timer-display" aria-live="polite">
          {countdown}
        </div>
        <h2 className="timer-text-bottom">are you ready for it</h2>
      </div>

      <div className={`heart-animation ${heartActive ? 'rise' : 'hidden'}`} aria-hidden="true">
        <svg className="heart-svg" viewBox="0 0 100 100" role="presentation">
          <path
            d="M50 87.5s-30-18.5-40.5-35C-2 30 11 12.5 30 12.5c8.5 0 15.5 4.5 20 10.5 4.5-6 11.5-10.5 20-10.5 19 0 32 17.5 20.5 40C80 69 50 87.5 50 87.5z"
            fill="currentColor"
          />
        </svg>
      </div>
    </div>
  )
}

