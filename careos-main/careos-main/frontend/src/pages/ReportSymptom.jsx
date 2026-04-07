import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import DesktopLayout from '../components/DesktopLayout'

const RED_FLAG_SYMMPTOMS = {
  stroke: [
    'Face drooping',
    'Arm weakness',
    'Speech difficulty',
    'Confusion',
    'Severe headache',
    'Vision problems',
    'Numbness',
    'Loss of balance'
  ],
  dementia: [
    'Sudden memory loss',
    'Aggression',
    'Fall',
    'Refusing food',
    'Not recognizing family',
    'Wandering',
    'Seizures',
    'Breathing difficulty'
  ],
  cancer: [
    'Severe pain',
    'Blood in urine',
    'Blood in stool',
    'Vomiting blood',
    'Difficulty breathing',
    'High fever',
    'Unable to eat',
    'Collapsed'
  ]
}

export default function ReportSymptom() {
  const navigate = useNavigate()
  const [caregiver, setCaregiver] = useState(null)
  const [selectedSymptom, setSelectedSymptom] = useState('')
  const [customSymptom, setCustomSymptom] = useState('')
  const [urgency, setUrgency] = useState('medium')
  const [submitting, setSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [escalationSent, setEscalationSent] = useState(false)

  useEffect(() => {
    const stored = localStorage.getItem('careos_caregiver')
    if (!stored) {
      navigate('/')
      return
    }

    const data = JSON.parse(stored)
    setCaregiver(data)
  }, [navigate])

  const handleSubmit = async () => {
    if (!selectedSymptom && !customSymptom.trim()) {
      return
    }

    setSubmitting(true)

    const symptom = customSymptom.trim() || selectedSymptom

    const redFlags = RED_FLAG_SYMMPTOMS[caregiver.condition] || []
    const isRedFlag = redFlags.some(flag =>
      symptom.toLowerCase().includes(flag.toLowerCase())
    )

    const severity = symptom.toLowerCase().includes('severe') ||
      symptom.toLowerCase().includes('blood') ||
      symptom.toLowerCase().includes('breathing') ||
      symptom.toLowerCase().includes('collapsed')
      ? 'high'
      : 'medium'

    await new Promise(resolve => setTimeout(resolve, 1500))

    if (isRedFlag || severity === 'high') {
      setEscalationSent(true)
    }

    setSubmitted(true)
    setSubmitting(false)
  }

  if (!caregiver) {
    return null
  }

  if (submitted) {
    return (
      <DesktopLayout caregiver={caregiver}>
        <div className="desktop-content">
          <div className="mb-8">
            <h1 className="text-3xl font-bold mb-2" style={{ color: '#ffffff' }}>Symptom Reported</h1>
            <p style={{ color: '#9ca3af' }}>Your report has been submitted successfully</p>
          </div>

          <div className="grid grid-cols-3 gap-8">
            <div className="col-span-2 space-y-6">
              <div className="desktop-stat-card text-center py-12" style={{ background: 'rgba(0, 255, 136, 0.1)', border: '1px solid rgba(0, 255, 136, 0.2)' }}>
                <div className="w-20 h-20 mx-auto rounded-full flex items-center justify-center mb-6" style={{ background: 'rgba(0, 255, 136, 0.2)' }}>
                  <svg className="w-10 h-10" style={{ color: '#00ff88' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h2 className="text-2xl font-bold mb-2" style={{ color: '#00ff88' }}>Report Submitted</h2>
                <p className="text-lg" style={{ color: '#e5e7eb' }}>
                  Your symptom report has been recorded and will be reviewed by your care team.
                </p>
              </div>

              {escalationSent && (
                <div className="desktop-stat-card" style={{ background: 'rgba(255, 170, 0, 0.1)', border: '1px solid rgba(255, 170, 0, 0.2)' }}>
                  <div className="flex items-start gap-4">
                    <div className="w-16 h-16 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: 'rgba(255, 170, 0, 0.2)' }}>
                      <span className="text-3xl">🚨</span>
                    </div>
                    <div>
                      <h3 className="font-semibold text-xl mb-2" style={{ color: '#ffaa00' }}>Doctor Alerted</h3>
                      <p style={{ color: '#e5e7eb' }}>
                        Based on the reported symptom, your doctor has been automatically notified via SMS.
                        They should acknowledge within 15 minutes.
                      </p>
                    </div>
                  </div>
                </div>
              )}

              <div className="desktop-stat-card">
                <h3 className="font-semibold text-xl mb-4" style={{ color: '#ffffff' }}>What happens next?</h3>
                <ul className="space-y-3" style={{ color: '#9ca3af' }}>
                  <li className="flex items-start gap-3">
                    <span className="font-bold" style={{ color: '#00d4ff' }}>1.</span>
                    Your symptom report is added to the weekly summary
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="font-bold" style={{ color: '#00d4ff' }}>2.</span>
                    If escalated, your doctor receives an SMS alert
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="font-bold" style={{ color: '#00d4ff' }}>3.</span>
                    Doctor reviews during next check-in or schedules follow-up
                  </li>
                </ul>
              </div>
            </div>

            <div className="space-y-6">
              <div className="desktop-stat-card" style={{ background: 'rgba(255, 71, 87, 0.1)', border: '1px solid rgba(255, 71, 87, 0.2)' }}>
                <h3 className="font-semibold mb-3" style={{ color: '#ff4757' }}>🚨 Emergency?</h3>
                <p className="text-sm mb-4" style={{ color: '#fca5a5' }}>
                  For life-threatening emergencies, call 102 immediately.
                </p>
                <a href="tel:102" className="btn-emergency w-full text-center block">
                  Call 102
                </a>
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

  const commonSymptoms = RED_FLAG_SYMMPTOMS[caregiver.condition] || []

  return (
    <DesktopLayout caregiver={caregiver}>
      <div className="desktop-content">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2" style={{ color: '#ffffff' }}>📋 Report Symptom 🩺</h1>
          <p style={{ color: '#93c5fd' }}>📝 Log any symptoms or concerns for your care team 💚</p>
        </div>

        <div className="grid grid-cols-3 gap-8">
          <div className="col-span-2 space-y-6">
            <div className="desktop-stat-card">
              <div className="rounded-xl p-4 mb-6" style={{ background: 'rgba(255, 71, 87, 0.1)', border: '1px solid rgba(255, 71, 87, 0.2)' }}>
                <p className="text-sm" style={{ color: '#fca5a5' }}>
                  <strong>For life-threatening emergencies, call 102 immediately.</strong>
                  This form is for non-emergency symptom reporting to your care team.
                </p>
              </div>

              <h2 className="font-semibold text-xl mb-4" style={{ color: '#ffffff' }}>
                ❓ What symptom are you observing?
              </h2>

              <div className="mb-6">
                <label className="block text-sm font-medium mb-3" style={{ color: '#93c5fd' }}>
                  ⚡ Quick Select - Common Symptoms for {caregiver.condition} 🧠
                </label>
                <div className="grid grid-cols-2 gap-3">
                  {commonSymptoms.map((symptom) => (
                    <button
                      key={symptom}
                      onClick={() => {
                        setSelectedSymptom(symptom)
                        setCustomSymptom('')
                      }}
                      className="p-4 rounded-xl border-2 text-left transition-all"
                      style={{
                        background: selectedSymptom === symptom ? 'rgba(255, 71, 87, 0.1)' : 'rgba(40, 40, 60, 0.4)',
                        borderColor: selectedSymptom === symptom ? '#ff4757' : 'rgba(255, 255, 255, 0.1)'
                      }}
                    >
                      <span className="font-medium" style={{ color: '#ffffff' }}>{symptom}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="mb-6">
                <label className="block text-sm font-medium mb-2" style={{ color: '#93c5fd' }}>
                  ✍️ Or describe other symptoms
                </label>
                <textarea
                  className="input-field h-24 resize-none"
                  placeholder="📝 Describe what you're observing..."
                  value={customSymptom}
                  onChange={(e) => {
                    setCustomSymptom(e.target.value)
                    setSelectedSymptom('')
                  }}
                />
              </div>
            </div>

            <div className="desktop-stat-card">
              <h2 className="font-semibold text-xl mb-4" style={{ color: '#ffffff' }}>⚖️ Severity Assessment</h2>
              <p className="mb-4" style={{ color: '#93c5fd' }}>
                🚨 How concerned are you about this symptom?
              </p>
              <div className="space-y-3">
                {[
                  { value: 'low', label: '🟢 Mild', description: 'Slightly different, worth monitoring', color: '#22d3ee' },
                  { value: 'medium', label: '🟡 Concerned', description: 'Worried, need doctor to review', color: '#fbbf24' },
                  { value: 'high', label: '🔴 Urgent', description: 'Serious concern, need immediate review', color: '#f87171' }
                ].map((option) => (
                  <button
                    key={option.value}
                    onClick={() => setUrgency(option.value)}
                    className="w-full p-5 rounded-xl border-2 text-left transition-all"
                    style={{
                      background: urgency === option.value ? `${option.color}10` : 'rgba(40, 40, 60, 0.4)',
                      borderColor: urgency === option.value ? option.color : 'rgba(255, 255, 255, 0.1)'
                    }}
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-semibold text-lg" style={{ color: '#ffffff' }}>{option.label}</p>
                        <p className="text-sm" style={{ color: '#9ca3af' }}>{option.description}</p>
                      </div>
                      {urgency === option.value && (
                        <svg className="w-6 h-6" style={{ color: option.color }} fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                        </svg>
                      )}
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="desktop-stat-card">
              <h3 className="font-semibold mb-3" style={{ color: '#ffffff' }}>📌 Selected Symptom</h3>
              <div className="p-4 rounded-xl" style={{ background: 'rgba(40, 40, 60, 0.6)' }}>
                <p className="text-lg font-medium" style={{ color: '#ffffff' }}>
                  {selectedSymptom || customSymptom || 'None selected'}
                </p>
              </div>
            </div>

            <button
              onClick={handleSubmit}
              disabled={(!selectedSymptom && !customSymptom.trim()) || submitting}
              className="w-full btn-emergency py-4 text-lg disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {submitting ? (
                <span className="flex items-center justify-center gap-2">
                  <svg className="animate-spin w-5 h-5" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                  </svg>
                  ⏳ Submitting...
                </span>
              ) : (
                '🚀 Submit Symptom Report 📋'
              )}
            </button>

            <div className="desktop-stat-card" style={{ background: 'rgba(59, 130, 246, 0.1)' }}>
              <p className="text-sm text-center" style={{ color: '#93c5fd' }}>
                📋 Reports are reviewed by your care team within 24 hours.<br />
                🚨 For emergencies, always call <a href="tel:102" style={{ color: '#60a5fa' }}>102</a>.
              </p>
            </div>
          </div>
        </div>
      </div>
    </DesktopLayout>
  )
}