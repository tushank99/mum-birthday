export const SCREEN_IDS = {
  SCREEN1: 1,
  SCREEN2: 2,
  SCREEN3: 3,
  SCREEN4: 4,
  SCREEN5: 5,
  SCREEN6: 6,
}

export function switchScreen(setCurrentScreen, toScreenId, delay = 0) {
  if (typeof setCurrentScreen !== 'function') return () => {}

  const timeoutId = window.setTimeout(() => {
    setCurrentScreen(toScreenId)
  }, delay)

  return () => window.clearTimeout(timeoutId)
}

