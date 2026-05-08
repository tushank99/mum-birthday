import React from 'react'
import { BirthdayProvider, useBirthday } from './birthday/BirthdayContext.jsx'
import Background from './components/Background.jsx'
import Screen1Countdown from './components/screens/Screen1Countdown.jsx'
import Screen2BirthdayMoment from './components/screens/Screen2BirthdayMoment.jsx'
import Screen3CakeCandle from './components/screens/Screen3CakeCandle.jsx'
import Screen4Placeholder from './components/screens/Screen4Placeholder.jsx'
import Screen5Placeholder from './components/screens/Screen5Placeholder.jsx'
import Screen6Quiz from './components/screens/Screen6Quiz.jsx'
import Screen7Letter from './components/screens/Screen7Letter.jsx'

function Screens() {
  const { currentScreen } = useBirthday()

  if (currentScreen === 1) return <Screen1Countdown />
  if (currentScreen === 2) return <Screen2BirthdayMoment />
  if (currentScreen === 3) return <Screen3CakeCandle />
  if (currentScreen === 4) return <Screen4Placeholder />
  if (currentScreen === 5) return <Screen5Placeholder />
  if (currentScreen === 6) return <Screen6Quiz />
  if (currentScreen === 7) return <Screen7Letter />

  return <Screen1Countdown />
}

function WhiteOverlay() {
  const { whiteOverlayOpacity } = useBirthday()
  return <div className="white-overlay" style={{ opacity: whiteOverlayOpacity }} />
}

export default function App() {
  return (
    <BirthdayProvider>
      <div className="birthday-app-root">
        <Background />
        <div className="birthday-ui">
          <Screens />
        </div>
        <WhiteOverlay />
      </div>
    </BirthdayProvider>
  )
}

