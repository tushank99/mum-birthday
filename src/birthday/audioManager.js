import { Howl } from 'howler'
import happyBirthdaySrc from '../assets/audio/Happy_birthday_to_you_MIDI(chosic.com).mp3'

let audioCtx = null
let howlerReady = false
let tickHowl = null
let chimeHowl = null

function getAudioContext() {
  if (!audioCtx) {
    audioCtx = new (window.AudioContext || window.webkitAudioContext)()
  }
  return audioCtx
}

async function initHowler() {
  if (howlerReady) return

  // Optional: if you later add `/public/audio/tick.mp3` and `/public/audio/chime.mp3`,
  // Howler will be used for zero-latency playback. Otherwise we fall back to WebAudio.
  tickHowl = new Howl({
    src: ['/audio/tick.mp3'],
    volume: 0.6,
    html5: true,
    onload: () => {
      // `onload` fires per-sound; wait for both before switching.
    },
    onloaderror: () => {
      // Keep fallback behavior.
    },
  })

  chimeHowl = new Howl({
    src: ['/audio/chime.mp3'],
    volume: 0.7,
    html5: true,
    onloaderror: () => {
      // Keep fallback behavior.
    },
  })

  // Mark ready optimistically; if files don't exist, play will fail and we fallback.
  howlerReady = true
}

export async function unlockAudioContext() {
  const ctx = getAudioContext()
  if (ctx.state === 'suspended') {
    await ctx.resume()
  }
  await initHowler()
}

function safeFallbackTick() {
  const ctx = getAudioContext()
  const now = ctx.currentTime

  const osc = ctx.createOscillator()
  osc.type = 'triangle'
  osc.frequency.setValueAtTime(880, now)

  const gain = ctx.createGain()
  gain.gain.setValueAtTime(0.0001, now)
  gain.gain.exponentialRampToValueAtTime(0.05, now + 0.01)
  gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.12)

  osc.connect(gain)
  gain.connect(ctx.destination)

  osc.start(now)
  osc.stop(now + 0.13)
}

function safeFallbackChime() {
  const ctx = getAudioContext()
  const now = ctx.currentTime

  const notes = [659.25, 783.99, 1046.5] // E5, G5, C6-ish
  notes.forEach((freq, i) => {
    const osc = ctx.createOscillator()
    osc.type = 'sine'
    osc.frequency.setValueAtTime(freq, now + i * 0.04)

    const gain = ctx.createGain()
    gain.gain.setValueAtTime(0.0001, now + i * 0.04)
    gain.gain.exponentialRampToValueAtTime(0.07, now + i * 0.04 + 0.01)
    gain.gain.exponentialRampToValueAtTime(0.0001, now + i * 0.04 + 0.55)

    osc.connect(gain)
    gain.connect(ctx.destination)

    osc.start(now + i * 0.04)
    osc.stop(now + i * 0.6)
  })
}

export function playTick() {
  if (howlerReady && tickHowl) {
    try {
      tickHowl.play()
      return
    } catch {
      // Fallback below.
    }
  }
  safeFallbackTick()
}

export function playChime() {
  if (howlerReady && chimeHowl) {
    try {
      chimeHowl.play()
      return
    } catch {
      // Fallback below.
    }
  }
  safeFallbackChime()
}

/* ── Birthday song (persists across screen changes) ── */
let birthdayAudio = null

export function startBirthdayMusic() {
  if (!birthdayAudio) {
    birthdayAudio = new Audio(happyBirthdaySrc)
    birthdayAudio.loop = true
    birthdayAudio.volume = 0.75
  }
  birthdayAudio.currentTime = 0
  birthdayAudio.play().catch(() => {})
}

export function stopBirthdayMusic() {
  if (birthdayAudio) {
    birthdayAudio.pause()
    birthdayAudio.currentTime = 0
  }
}
