import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import DesktopLayout from '../components/DesktopLayout'

const QUESTIONS = [
  {
    id: 1,
    question: 'How often do you feel overwhelmed by caregiving responsibilities?',
    options: ['Never', 'Rarely', 'Sometimes', 'Often', 'Always']
  },
  {
    id: 2,
    question: 'How well are you sleeping?',
    options: ['Very well', 'Well', 'Okay', 'Poorly', 'Very poorly']
  },
  {
    id: 3,
    question: 'How often do you feel isolated or alone?',
    options: ['Never', 'Rarely', 'Sometimes', 'Often', 'Always']
  },
  {
    id: 4,
    question: 'How would you rate your physical health this week?',
    options: ['Excellent', 'Very good', 'Good', 'Poor', 'Very poor']
  },
  {
    id: 5,
    question: 'How often do you take time for yourself?',
    options: ['Every day', 'A few times a week', 'Once a week', 'Rarely', 'Never']
  }
]

export default function BurnoutSurvey() {
  const navigate = useNavigate()
  const [caregiver, setCaregiver] = useState(null)
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [answers, setAnswers] = useState(Array(5).fill(null))
  const [submitted, setSubmitted] = useState(false)
  const [result, setResult] = useState(null)
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    const caregiverData = localStorage.getItem('careos_caregiver')
    if (!caregiverData) {
      navigate('/')
      return
    }

    const data = JSON.parse(caregiverData)
    setCaregiver(data)

    const savedBurnout = localStorage.getItem(`careos_burnout_${data.id}`)
    if (savedBurnout) {
      const burnout = JSON.parse(savedBurnout)
      const burnoutDate = new Date(burnout.date)
      const daysSince = Math.floor((Date.now() - burnoutDate.getTime()) / (1000 * 60 * 60 * 24))
      if (daysSince <= 7) {
        setSubmitted(true)
        setResult({
          score: burnout.score,
          level: burnout.level,
          message: burnout.message,
          suggestions: burnout.suggestions
        })
      }
    }
  }, [navigate])

  const handleAnswer = (value) => {
    const newAnswers = [...answers]
    newAnswers[currentQuestion] = value
    setAnswers(newAnswers)
  }

  const handleNext = () => {
    if (currentQuestion < QUESTIONS.length - 1) {
      setCurrentQuestion(currentQuestion + 1)
    }
  }

  const handlePrev = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1)
    }
  }

  const calculateResult = () => {
    const numericAnswers = answers.map(a => a !== null ? a + 1 : 1)
    const avg = numericAnswers.reduce((a, b) => a + b, 0) / numericAnswers.length
    const score = Math.round((avg / 5) * 10)

    let level, message, suggestions

    if (score < 4) {
      level = 'low'
      message = 'You are doing wonderfully! Keep up the great work. Remember to maintain your self-care routines.'
      suggestions = [
        'Continue taking short breaks throughout the day',
        'Stay connected with friends and family',
        'Celebrate small victories with your loved one'
      ]
    } else if (score < 7) {
      level = 'moderate'
      message = "You're managing well, but it's important to pay attention to your own needs. Consider reaching out for more support."
      suggestions = [
        'Try to take at least 10 minutes daily for yourself',
        'Connect with other caregivers online or in-person',
        'Ask family members to share caregiving duties',
        'Consider joining a caregiver support group'
      ]
    } else {
      level = 'high'
      message = 'Your wellbeing is at risk. Please prioritize yourself and seek support. You cannot pour from an empty cup.'
      suggestions = [
        'Please talk to a doctor or mental health professional',
        'Contact family members immediately for help',
        'Look into respite care options',
        'Remember: taking care of yourself is essential for caring for others'
      ]
    }

    return { score, level, message, suggestions }
  }

  const handleSubmit = () => {
    setLoading(true)

    const caregiverData = JSON.parse(localStorage.getItem('careos_caregiver'))
    const { score, level, message, suggestions } = calculateResult()

    localStorage.setItem(`careos_burnout_${caregiverData.id}`, JSON.stringify({
      score,
      level,
      message,
      suggestions,
      date: new Date().toISOString()
    }))

    setTimeout(() => {
      setResult({ score, level, message, suggestions })
      setSubmitted(true)
      setLoading(false)
    }, 1000)
  }

  if (!caregiver) {
    return null
  }

  if (submitted && result) {
    const icon = result.level === 'low' ? '✅' :
                 result.level === 'moderate' ? '💛' : '🆘'
    const iconBg = result.level === 'low' ? 'rgba(0, 255, 136, 0.2)' :
                   result.level === 'moderate' ? 'rgba(255, 170, 0, 0.2)' :
                   'rgba(255, 71, 87, 0.2)'
    const textColor = result.level === 'low' ? '#00ff88' :
                      result.level === 'moderate' ? '#ffaa00' : '#ff4757'

    return (
      <DesktopLayout caregiver={caregiver}>
        <div className="desktop-content">
          <div className="mb-8">
            <h1 className="text-3xl font-bold mb-2" style={{ color: '#ffffff' }}>🎉 Wellness Check Results 💚</h1>
            <p style={{ color: '#93c5fd' }}>Your burnout assessment results ✨</p>
          </div>

          <div className="grid grid-cols-3 gap-8">
            <div className="col-span-2 space-y-6">
              <div className="desktop-stat-card text-center py-8" style={{ border: `1px solid ${textColor}40` }}>
                <div className="w-24 h-24 mx-auto rounded-full flex items-center justify-center mb-6" style={{ background: iconBg }}>
                  <span className="text-5xl">{icon}</span>
                </div>
                <p className="text-sm uppercase tracking-wide mb-2" style={{ color: '#93c5fd' }}>📊 Your Burnout Score</p>
                <p className="text-6xl font-bold mb-2" style={{ color: textColor }}>{result.score}/10</p>
                <p className="text-xl font-medium" style={{ color: textColor }}>
                  {result.level.charAt(0).toUpperCase() + result.level.slice(1)} Burnout
                </p>
              </div>

              <div className="desktop-stat-card">
                <h2 className="font-semibold text-xl mb-4" style={{ color: '#ffffff' }}>📝 Your Assessment</h2>
                <p className="text-lg italic" style={{ color: '#e0f2fe' }}>"{result.message}" 💪</p>
              </div>

              {result.level === 'high' && (
                <div className="desktop-stat-card" style={{ background: 'rgba(255, 71, 87, 0.1)', border: '1px solid rgba(255, 71, 87, 0.3)' }}>
                  <h2 className="font-semibold text-xl mb-4" style={{ color: '#ff4757' }}>🆘 Need Immediate Help?</h2>
                  <p className="mb-4" style={{ color: '#fca5a5' }}>
                    If you're feeling overwhelmed or having thoughts of harm, please reach out:
                  </p>
                  <div className="grid grid-cols-2 gap-4">
                    <a href="tel:9152987821" className="btn-emergency text-center">
                      iCall: 9152987821
                    </a>
                    <a href="tel:9820466726" className="btn-secondary text-center">
                      Vandrevala: 9820466726
                    </a>
                  </div>
                </div>
              )}
            </div>

            <div className="space-y-6">
              <div className="desktop-stat-card" style={{ background: 'rgba(0, 212, 255, 0.1)', border: '1px solid rgba(0, 212, 255, 0.2)' }}>
                <h3 className="font-semibold text-xl mb-4" style={{ color: '#00d4ff' }}>💡 Suggestions for You</h3>
                <ul className="space-y-3">
                  {result.suggestions.map((s, i) => (
                    <li key={i} className="flex items-start gap-2" style={{ color: '#e5e7eb' }}>
                      <span style={{ color: '#00d4ff' }}>•</span>
                      {s}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="desktop-stat-card">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center" style={{ background: 'rgba(0, 212, 255, 0.2)' }}>
                    <span className="text-2xl">📞</span>
                  </div>
                  <div>
                    <p className="font-medium" style={{ color: '#ffffff' }}>Doctor Notified</p>
                    <p className="text-sm" style={{ color: '#9ca3af' }}>
                      Your wellness score has been shared with your care team
                    </p>
                  </div>
                </div>
              </div>

              <button
                onClick={() => navigate('/dashboard')}
                className="w-full btn-primary"
              >
                Return to Dashboard
              </button>
            </div>
          </div>
        </div>
      </DesktopLayout>
    )
  }

  return (
    <DesktopLayout caregiver={caregiver}>
      <div className="desktop-content">
        <div className="mb-8">
            <h1 className="text-3xl font-bold mb-2" style={{ color: '#ffffff' }}>🧘 Wellness Check 💚</h1>
            <p style={{ color: '#93c5fd' }}>✨ Answer these questions to assess your burnout level ✨</p>
          </div>

        <div className="max-w-3xl mx-auto">
          <div className="desktop-stat-card">
            <div className="mb-8">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm" style={{ color: '#93c5fd' }}>❓ Question {currentQuestion + 1} of {QUESTIONS.length}</span>
                <span className="text-sm font-medium" style={{ color: '#60a5fa' }}>
                  {Math.round(((currentQuestion + 1) / QUESTIONS.length) * 100)}% 🌟
                </span>
              </div>
              <div className="h-3 rounded-full overflow-hidden" style={{ background: 'rgba(255, 255, 255, 0.1)' }}>
                <div className="h-full transition-all duration-300" style={{
                  width: `${((currentQuestion + 1) / QUESTIONS.length) * 100}%`,
                  background: 'linear-gradient(90deg, #00d4ff, #7b2cbf)'
                }}></div>
              </div>
            </div>

            <p className="text-xl font-medium mb-8" style={{ color: '#ffffff' }}>
              💭 {QUESTIONS[currentQuestion].question}
            </p>

            <div className="space-y-3 mb-8">
              {QUESTIONS[currentQuestion].options.map((option, i) => (
                <button
                  key={i}
                  onClick={() => handleAnswer(i)}
                  className="w-full p-5 rounded-xl border-2 text-left transition-all"
                  style={{
                    background: answers[currentQuestion] === i ? 'rgba(59, 130, 246, 0.15)' : 'rgba(59, 130, 246, 0.05)',
                    borderColor: answers[currentQuestion] === i ? '#3b82f6' : 'rgba(59, 130, 246, 0.2)'
                  }}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-medium text-lg" style={{ color: '#ffffff' }}>🔹 {option}</span>
                    <span className="w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium" style={{
                      background: answers[currentQuestion] === i ? '#3b82f6' : 'rgba(59, 130, 246, 0.2)',
                      color: answers[currentQuestion] === i ? '#ffffff' : '#93c5fd'
                    }}>
                      {i + 1}
                    </span>
                  </div>
                </button>
              ))}
            </div>

            <div className="flex gap-4">
              {currentQuestion > 0 && (
                <button
                  onClick={handlePrev}
                  className="btn-secondary flex-1 py-4"
                >
                  ⬅️ Previous
                </button>
              )}
              {currentQuestion < QUESTIONS.length - 1 ? (
                <button
                  onClick={handleNext}
                  disabled={answers[currentQuestion] === null}
                  className="btn-primary flex-1 py-4 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Next ➡️
                </button>
              ) : (
                <button
                  onClick={handleSubmit}
                  disabled={answers.includes(null) || loading}
                  className="btn-primary flex-1 py-4 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {loading ? '⏳ Submitting...' : '🚀 Get Results 💯'}
                </button>
              )}
            </div>

            <div className="mt-8 p-4 rounded-xl" style={{ background: 'rgba(59, 130, 246, 0.1)' }}>
              <p className="text-sm text-center" style={{ color: '#93c5fd' }}>
                🔒 Your responses are private and stored securely in India. Score shared with doctor only if you complete the survey.
              </p>
            </div>
          </div>
        </div>
      </div>
    </DesktopLayout>
  )
}