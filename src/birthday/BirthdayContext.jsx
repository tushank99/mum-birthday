import React, { createContext, useCallback, useContext, useMemo, useState } from 'react'
import { unlockAudioContext } from './audioManager.js'

const BirthdayContext = createContext(null)

export function BirthdayProvider({ children }) {
  const [currentScreen, setCurrentScreen] = useState(1)
  const [audioUnlocked, setAudioUnlocked] = useState(false)
  const [whiteOverlayOpacity, setWhiteOverlayOpacity] = useState(0)

  const unlockAudio = useCallback(async () => {
    if (audioUnlocked) return true
    try {
      await unlockAudioContext()
      setAudioUnlocked(true)
      return true
    } catch {
      return false
    }
  }, [audioUnlocked])

  const value = useMemo(
    () => ({
      currentScreen,
      setCurrentScreen,
      audioUnlocked,
      unlockAudio,
      whiteOverlayOpacity,
      setWhiteOverlayOpacity,
    }),
    [currentScreen, audioUnlocked, unlockAudio, whiteOverlayOpacity],
  )

  return <BirthdayContext.Provider value={value}>{children}</BirthdayContext.Provider>
}

export function useBirthday() {
  const ctx = useContext(BirthdayContext)
  if (!ctx) throw new Error('useBirthday must be used inside BirthdayProvider')
  return ctx
}

