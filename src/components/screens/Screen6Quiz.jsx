import React, { useState } from 'react'
import { useBirthday } from '../../birthday/BirthdayContext.jsx'

const QUESTIONS = [
  {
    id: 'q1',
    question: 'Nickname everyone calls you 💕',
    answer: 'Vaishu',
  },
  {
    id: 'q2',
    question: 'Your favourite child (Trick question 😏)',
    answer: 'Akanksha',
  },
  {
    id: 'q3',
    question: "Favourite place for shopping (Hint: ends with 'market')",
    answer: 'Sunday Market',
  },
  {
    id: 'q4',
    question: 'Makeup product you use many times a day ✨',
    answer: 'Sunscreen',
  },
  {
    id: 'q5',
    question: 'Fav. hobby 🎵',
    answer: 'Singing',
  },
  {
    id: 'q6',
    question: 'Dish nobody can recreate like you 🍗',
    answer: 'Chicken',
  },
]

function normalise(str) {
  return str.trim().toLowerCase()
}

function QuizCard({ q, index, onCorrect }) {
  const [value, setValue] = useState('')
  const [attempts, setAttempts] = useState(0)
  const [status, setStatus] = useState('idle') // idle | wrong | correct
  const [showHintBtn, setShowHintBtn] = useState(false)
  const [hintRevealed, setHintRevealed] = useState(false)

  const firstLetter = q.answer[0].toUpperCase()

  const handleSubmit = (e) => {
    e.preventDefault()
    if (status === 'correct') return

    if (normalise(value) === normalise(q.answer)) {
      setStatus('correct')
      onCorrect()
    } else {
      const newAttempts = attempts + 1
      setAttempts(newAttempts)
      setStatus('wrong')
      if (newAttempts >= 1) setShowHintBtn(true)
      // Reset shake after animation
      setTimeout(() => {
        if (normalise(value) !== normalise(q.answer)) {
          setStatus('idle-wrong') // keeps red border but no shake class
        }
      }, 600)
    }
  }

  const handleHint = () => {
    setHintRevealed(true)
    setShowHintBtn(false)
  }

  return (
    <div
      className={`quiz-card ${status === 'correct' ? 'quiz-card--correct' : ''} ${status === 'wrong' ? 'quiz-card--shake' : ''}`}
      id={`quiz-card-${q.id}`}
    >
      <div className="quiz-card__number">{index + 1}</div>

      <p className="quiz-card__question">{q.question}</p>

      {hintRevealed && (
        <div className="quiz-hint-revealed" id={`hint-${q.id}`}>
          💡 First letter: <strong>{firstLetter}</strong>
        </div>
      )}

      {status === 'correct' ? (
        <div className="quiz-correct-msg" id={`correct-${q.id}`}>
          ✅ {q.answer}
        </div>
      ) : (
        <form className="quiz-card__form" onSubmit={handleSubmit}>
          <input
            id={`input-${q.id}`}
            type="text"
            className={`quiz-input ${status === 'wrong' || status === 'idle-wrong' ? 'quiz-input--wrong' : ''}`}
            placeholder="Your answer…"
            value={value}
            onChange={(e) => setValue(e.target.value)}
            autoComplete="off"
          />
          <button
            id={`submit-${q.id}`}
            type="submit"
            className="quiz-submit-btn"
          >
            ➜
          </button>
        </form>
      )}

      {showHintBtn && status !== 'correct' && (
        <button
          id={`hint-btn-${q.id}`}
          type="button"
          className="quiz-hint-btn"
          onClick={handleHint}
        >
          🤔 Want a hint?
        </button>
      )}
    </div>
  )
}

export default function Screen6Quiz() {
  const { setCurrentScreen } = useBirthday()
  const [correctCount, setCorrectCount] = useState(0)
  const [allDone, setAllDone] = useState(false)

  const handleCorrect = () => {
    setCorrectCount((prev) => {
      const next = prev + 1
      if (next === QUESTIONS.length) {
        setTimeout(() => setAllDone(true), 700)
      }
      return next
    })
  }

  if (allDone) {
    return (
      <div id="screen6" className="screen quiz-screen">
        <div className="quiz-complete-overlay" id="quizComplete">
          <div className="quiz-complete-emoji">🎉</div>
          <h1 className="quiz-complete-title">You got every answer right!</h1>
          <p className="quiz-complete-sub">
            Because this story has always been yours 💕
          </p>
          <button
            id="quizDoneBtn"
            className="quiz-done-btn"
            onClick={() => setCurrentScreen(7)}
          >
            See your message 🎁
          </button>
        </div>
      </div>
    )
  }

  return (
    <div id="screen6" className="screen quiz-screen">
      <div className="quiz-header">
        <h2 className="quiz-title" id="quizTitle">
          How well do you know yourself? 💭
        </h2>
        <div className="quiz-progress" id="quizProgress">
          {correctCount} / {QUESTIONS.length} ✓
        </div>
      </div>

      <div className="quiz-scroll-area" id="quizScrollArea">
        {QUESTIONS.map((q, i) => (
          <QuizCard key={q.id} q={q} index={i} onCorrect={handleCorrect} />
        ))}
      </div>
    </div>
  )
}
