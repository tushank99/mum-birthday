import React, { useEffect, useMemo, useRef, useState } from 'react'
import { useBirthday } from '../../birthday/BirthdayContext.jsx'
import { stopBirthdayMusic } from '../../birthday/audioManager.js'

const SIDES = ['top', 'right', 'bottom', 'left']

export default function Screen4Placeholder() {
  const { setCurrentScreen } = useBirthday()

  const timersRef = useRef([])
  const startYRef = useRef(0)
  const activeRibbonRef = useRef(null)
  const pullYRef = useRef({ top: 0, right: 0, bottom: 0, left: 0 })
  const transitionedRef = useRef(false)

  const [ribbonStates, setRibbonStates] = useState(() => ({
    top: { pulled: false, removed: false, pullY: 0, isDragging: false, untying: false },
    right: { pulled: false, removed: false, pullY: 0, isDragging: false, untying: false },
    bottom: { pulled: false, removed: false, pullY: 0, isDragging: false, untying: false },
    left: { pulled: false, removed: false, pullY: 0, isDragging: false, untying: false },
  }))

  const [boxRotation, setBoxRotation] = useState('rotateX(0deg) rotateY(0deg)')

  useEffect(() => {
    stopBirthdayMusic()
    document.body.classList.add('dark-mode')

    return () => {
      timersRef.current.forEach((t) => clearTimeout(t))
      timersRef.current = []
    }
  }, [])

  const pulledCount = useMemo(
    () => Object.values(ribbonStates).filter((r) => r.pulled).length,
    [ribbonStates],
  )

  useEffect(() => {
    if (pulledCount !== 4) return
    if (transitionedRef.current) return
    transitionedRef.current = true

    timersRef.current.push(
      setTimeout(() => {
        setCurrentScreen(5)
      }, 1000),
    )
  }, [pulledCount, setCurrentScreen])

  const handlePointerDown = (side) => (event) => {
    if (ribbonStates[side].pulled || ribbonStates[side].untying) return

    event.preventDefault()
    event.stopPropagation()

    startYRef.current = event.clientY
    activeRibbonRef.current = side

    setRibbonStates((prev) => ({
      ...prev,
      [side]: { ...prev[side], isDragging: true },
    }))

    const rotations = {
      top: 'rotateX(15deg) rotateY(0deg)',
      right: 'rotateX(0deg) rotateY(-15deg)',
      bottom: 'rotateX(-15deg) rotateY(0deg)',
      left: 'rotateX(0deg) rotateY(15deg)',
    }
    setBoxRotation(rotations[side])

    event.currentTarget.setPointerCapture(event.pointerId)
  }

  const handlePointerMove = (event) => {
    const activeSide = activeRibbonRef.current
    if (!activeSide) return

    setRibbonStates((prev) => {
      if (!prev[activeSide]?.isDragging || prev[activeSide].pulled || prev[activeSide].untying) return prev

      event.preventDefault()
      const delta = Math.max(0, event.clientY - startYRef.current)
      const clamped = Math.min(150, delta)
      pullYRef.current[activeSide] = clamped

      return {
        ...prev,
        [activeSide]: { ...prev[activeSide], pullY: clamped },
      }
    })
  }

  const handlePointerUp = (side) => (event) => {
    const activeSide = activeRibbonRef.current
    if (!activeSide) return

    event.preventDefault()
    try {
      event.currentTarget.releasePointerCapture(event.pointerId)
    } catch {
      // ignore
    }

    const currentPullY = pullYRef.current[activeSide] ?? 0

    if (currentPullY > 100) {
      setRibbonStates((prev) => ({
        ...prev,
        [activeSide]: { ...prev[activeSide], pulled: true, isDragging: false, untying: true },
      }))

      timersRef.current.push(
        setTimeout(() => {
          setRibbonStates((prev) => ({
            ...prev,
            [activeSide]: { ...prev[activeSide], removed: true, untying: false, pullY: 0 },
          }))
          pullYRef.current[activeSide] = 0
        }, 800),
      )
    } else {
      setRibbonStates((prev) => ({
        ...prev,
        [activeSide]: { ...prev[activeSide], pullY: 0, isDragging: false },
      }))
      pullYRef.current[activeSide] = 0
    }

    setBoxRotation('rotateX(0deg) rotateY(0deg)')
    activeRibbonRef.current = null
  }

  return (
    <div id="screen4" className="screen">
      <h1 className="gift-title">Here's Your Gift!</h1>

      <div className="untied-count">
        <p>
          <span id="ribbonCount">{pulledCount}</span>/4 ribbons untied
        </p>
      </div>

      <div className="gift-box-container">
        <div className="gift-box" id="giftBox" style={{ transform: boxRotation }}>
          {SIDES.map((side) => {
            const st = ribbonStates[side]
            if (st.removed) return null

            return (
              <div
                key={side}
                className={`ribbon-pull-area ribbon-${side} ${st.isDragging ? 'dragging' : ''} ${st.untying ? 'untying' : ''}`}
                onPointerDown={handlePointerDown(side)}
                onPointerMove={handlePointerMove}
                onPointerUp={handlePointerUp(side)}
                onPointerCancel={handlePointerUp(side)}
                style={{
                  transform:
                    side === 'top' || side === 'bottom'
                      ? `translateX(-50%) translateY(${st.pullY}px) translateZ(200px)`
                      : `translateY(-50%) translateX(${st.pullY}px) translateZ(200px)`,
                  cursor: st.isDragging ? 'grabbing' : 'grab',
                }}
              >
                <div
                  className={`ribbon ${st.untying ? 'untying' : ''} ${side === 'top' || side === 'bottom' ? 'ribbon-vertical' : 'ribbon-horizontal'
                    }`}
                />
                <div className="ribbon-bow" aria-hidden="true" />
                <div className="instruction">Pull Down ↓</div>
              </div>
            )
          })}

          <div className="box-face box-front" />
          <div className="box-face box-back" />
          <div className="box-face box-left-side" />
          <div className="box-face box-right-side" />
          <div className="box-face box-top-face" />
          <div className="box-face box-bottom-face" />
        </div>
      </div>
    </div>
  )
}
