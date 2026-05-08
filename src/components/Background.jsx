import React, { useMemo } from 'react'

export default function Background() {
  const floatingItems = useMemo(
    () =>
      Array.from({ length: 16 }, (_, index) => {
        const kind = index % 4 === 0 ? 'balloon' : 'heart'
        const left = 4 + Math.random() * 92
        const delay = Math.random() * 10
        const duration = 10 + Math.random() * 10
        const size = kind === 'balloon' ? 30 + Math.random() * 18 : 18 + Math.random() * 14
        const sway = -18 + Math.random() * 36
        const palette = kind === 'balloon' ? ['#F8C8DC', '#FFD166', '#FFB4A2', '#FFF3B0'] : ['#FFD166', '#FFF3B0', '#F8C8DC', '#FFB4A2']
        const color = palette[index % palette.length]

        return { index, kind, left, delay, duration, size, sway, color }
      }),
    [],
  )

  return (
    <>
      <div className="birthday-bg" />
      <div className="floating-decor" aria-hidden="true">
        {floatingItems.map((item) => (
          <div
            key={item.index}
            className={`floating-decor__item floating-decor__item--${item.kind}`}
            style={{
              left: `${item.left}%`,
              animationDelay: `${item.delay}s`,
              animationDuration: `${item.duration}s`,
              ['--drift']: `${item.sway}px`,
              ['--item-size']: `${item.size}px`,
              ['--item-color']: item.color,
            }}
          >
            {item.kind === 'balloon' ? (
              <svg viewBox="0 0 64 92" width="100%" height="100%" role="presentation">
                <ellipse cx="32" cy="30" rx="20" ry="25" fill="var(--item-color)" opacity="0.9" />
                <path d="M32 55 L28 70 L36 70 Z" fill="var(--item-color)" opacity="0.9" />
                <path d="M32 70 C31 79, 30 84, 28 90" stroke="rgba(255,255,255,0.7)" strokeWidth="2" fill="none" strokeLinecap="round" />
              </svg>
            ) : (
              <svg viewBox="0 0 64 64" width="100%" height="100%" role="presentation">
                <path
                  fill="var(--item-color)"
                  d="M47.7 4.3c-4.5 0-8.5 2.2-11.7 6.4C32.8 6.5 28.8 4.3 24.3 4.3 16 4.3 9.2 11.1 9.2 19.4c0 18.1 23.4 35.3 23.4 35.3s23.4-17.2 23.4-35.3c0-8.3-6.8-15.1-15.3-15.1z"
                />
              </svg>
            )}
          </div>
        ))}
      </div>
    </>
  )
}

