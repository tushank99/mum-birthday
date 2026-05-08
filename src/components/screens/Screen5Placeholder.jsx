import React, { useEffect, useRef, useState } from 'react'
import { useBirthday } from '../../birthday/BirthdayContext.jsx'

export default function Screen5Placeholder() {
  const { setCurrentScreen } = useBirthday()
  const [phase, setPhase] = useState('closed')
  const [opening, setOpening] = useState(false)
  const [catImgOk, setCatImgOk] = useState(true)

  const timersRef = useRef([])
  const laughRef = useRef(null)
  const meowRef = useRef(null)

  const clearAll = () => {
    timersRef.current.forEach((id) => clearTimeout(id))
    timersRef.current = []
  }

  const playAudio = (ref) => {
    try {
      const p = ref.current?.play()
      if (p && typeof p.catch === 'function') p.catch(() => { })
    } catch {
      // ignore unavailable media
    }
  }

  const runTimeline = () => {
    // 1) Lid opens for 1.5s.
    timersRef.current.push(
      setTimeout(() => {
        setPhase('open')

        // 2) Wait 0.5s then show empty message + laugh.
        timersRef.current.push(
          setTimeout(() => {
            setPhase('empty')
            playAudio(laughRef)

            // 3) After 2s, cat jump + meow + shake.
            timersRef.current.push(
              setTimeout(() => {
                setPhase('cat')
                playAudio(meowRef)
                document.body.classList.add('screen-shake')

                timersRef.current.push(
                  setTimeout(() => {
                    document.body.classList.remove('screen-shake')
                  }, 500),
                )

                // 4) After 2.5s, gift-on-the-way message.
                timersRef.current.push(
                  setTimeout(() => {
                    setPhase('gift-coming')

                    // 5) After 3s -> screen 6
                    timersRef.current.push(
                      setTimeout(() => {
                        setCurrentScreen(6)
                      }, 3000),
                    )
                  }, 2500),
                )
              }, 2000),
            )
          }, 500),
        )
      }, 1500),
    )
  }

  const onOpenBox = () => {
    if (opening) return
    setOpening(true)
    clearAll()
    document.body.classList.add('dark-mode')
    runTimeline()
  }

  useEffect(() => {
    return () => {
      clearAll()
      document.body.classList.remove('screen-shake')
    }
  }, [])

  return (
    <div id="screen5" className="screen">
      <div className="box-opening-container">
        {(phase === 'closed' || phase === 'opening') && (
          <div className="closed-box" id="closedBox">
            <div className={`box-lid ${opening ? 'opening' : ''}`} />
            <div className="box-body" />
          </div>
        )}

        {phase !== 'closed' && phase !== 'opening' && (
          <div className={`open-box ${phase === 'gift-coming' ? 'fade-out' : ''}`} id="openBox">
            <div className="box-lid-open" />
            <div className="box-body-open">
              <div className="box-inside" />
            </div>

            {(phase === 'empty' || phase === 'cat') && (
              <div className="empty-message" id="emptyMsg">
                <h2>It's Empty! 😂</h2>
              </div>
            )}

            {phase === 'cat' && (
              <div className="cat-container" id="catJump">
                {catImgOk ? (
                  <img
                    src="/assets/images/cat-surprise.gif"
                    alt="surprise cat"
                    className="cat-image"
                    onError={() => setCatImgOk(false)}
                  />
                ) : (
                  <div className="cat-emoji-fallback">🐱</div>
                )}
                <div className="meow-text">MEOWW! 🐱</div>
              </div>
            )}
          </div>
        )}
      </div>

      {!opening && (
        <button id="openBoxBtn" className="open-box-btn" type="button" onClick={onOpenBox}>
          Open the Box
        </button>
      )}

      {phase === 'gift-coming' && (
        <div className="gift-coming-message" id="giftComingMsg">
          <h1>Your Gift will reach you in a couple of days! 🎁</h1>
          <div className="loading-dots">
            <span />
            <span />
            <span />
          </div>
        </div>
      )}

      <audio ref={laughRef} id="laughSound" src="/assets/audio/laugh.mp3" />
      <audio ref={meowRef} id="meowSound" src="/assets/audio/meow.mp3" />
    </div>
  )
}
