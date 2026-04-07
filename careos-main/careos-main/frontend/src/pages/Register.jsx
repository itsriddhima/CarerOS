import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

const CONDITIONS = [
  { value: 'stroke', label: 'Stroke Recovery', icon: '🧠', description: 'Post-stroke care and rehabilitation' },
  { value: 'dementia', label: "Dementia/Alzheimer's", icon: '👵', description: 'Memory care and daily support' },
  { value: 'cancer', label: 'Cancer', icon: '🎗️', description: 'Oncology care and treatment support' }
]

export default function Register() {
  const navigate = useNavigate()
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    patientName: '',
    condition: ''
  })
  const [consent, setConsent] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!consent) {
      setError('Please accept the consent to continue')
      return
    }

    setLoading(true)
    setError('')

    try {
      const response = await fetch('/api/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      })

      const data = await response.json()

      if (response.ok) {
        localStorage.setItem('careos_caregiver', JSON.stringify(data.caregiver))
        navigate('/dashboard')
      } else {
        setError(data.error || 'Registration failed. Please try again.')
      }
    } catch (err) {
      setError('Network error. Please check your connection.')
    } finally {
      setLoading(false)
    }
  }

  const handleDemo = () => {
    const demoData = {
      id: 'demo-' + Date.now(),
      name: 'Demo Caregiver',
      phone: '+919876543210',
      patient_name: 'Demo Patient',
      condition: 'stroke',
      created_at: new Date().toISOString()
    }
    localStorage.setItem('careos_caregiver', JSON.stringify(demoData))
    navigate('/dashboard')
  }

  return (
    <div className="min-h-screen py-12">
      <div className="max-w-6xl mx-auto px-8">
        <button
          onClick={() => navigate('/')}
          className="mb-8 flex items-center gap-2 transition-colors"
          style={{ color: '#93c5fd' }}
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          🏠 Back to Home
        </button>

        <div className="grid grid-cols-2 gap-12">
          <div>
            <h1 className="text-4xl font-bold mb-4" style={{ color: '#ffffff' }}>✨ Get Your Care Plan 💖</h1>
            <p className="text-xl mb-8" style={{ color: '#bfdbfe' }}>
              🌟 Enter your details to receive your personalized AI-generated daily care checklist in under 2 minutes! 🚀
            </p>

            <div className="desktop-stat-card mb-8">
              <h2 className="text-lg font-semibold mb-4" style={{ color: '#ffffff' }}>🔧 How it works:</h2>
              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <div className="w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm flex-shrink-0 text-white" style={{ background: 'linear-gradient(135deg, #3b82f6, #60a5fa)' }}>1</div>
                  <div>
                    <p className="font-medium" style={{ color: '#ffffff' }}>📋 Enter patient condition</p>
                    <p className="text-sm" style={{ color: '#93c5fd' }}>Stroke 🧠, dementia 👵, or cancer 🎗️</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm flex-shrink-0 text-white" style={{ background: 'linear-gradient(135deg, #3b82f6, #60a5fa)' }}>2</div>
                  <div>
                    <p className="font-medium" style={{ color: '#ffffff' }}>🤖 AI generates personalized plan</p>
                    <p className="text-sm" style={{ color: '#93c5fd' }}>👨‍⚕️ Doctor-validated daily tasks ✨</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm flex-shrink-0 text-white" style={{ background: 'linear-gradient(135deg, #3b82f6, #60a5fa)' }}>3</div>
                  <div>
                    <p className="font-medium" style={{ color: '#ffffff' }}>✅ Complete tasks daily</p>
                    <p className="text-sm" style={{ color: '#93c5fd' }}>⏱️ Under 2 minutes per day ⏱️</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm flex-shrink-0 text-white" style={{ background: 'linear-gradient(135deg, #22d3ee, #00ff88)' }}>🎉</div>
                  <div>
                    <p className="font-medium" style={{ color: '#ffffff' }}>🌈 You're all set!</p>
                    <p className="text-sm" style={{ color: '#93c5fd' }}>💚 Free forever for caregivers 💚</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-2xl p-6" style={{ background: 'linear-gradient(135deg, rgba(59, 130, 246, 0.2), rgba(96, 165, 250, 0.2))', border: '1px solid rgba(59, 130, 246, 0.3)' }}>
              <p className="text-lg font-medium mb-2" style={{ color: '#60a5fa' }}>"68% of caregivers burn out within 6 months" 😟</p>
              <p style={{ color: '#bfdbfe' }}>💪 CarerOS keeps you healthy so you can keep caring! 🌟</p>
            </div>
          </div>

          <div>
            {error && (
              <div className="rounded-xl p-4 mb-6" style={{ background: 'rgba(255, 71, 87, 0.2)', border: '1px solid rgba(255, 71, 87, 0.3)', color: '#ff4757' }}>
                {error}
              </div>
            )}

            <div className="desktop-stat-card space-y-6">
              <div>
                <label className="block text-sm font-medium mb-2" style={{ color: '#e5e7eb' }}>
                  Your Name 👤
                </label>
                <input
                  type="text"
                  required
                  className="input-field text-lg py-4"
                  placeholder="Enter your full name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2" style={{ color: '#e5e7eb' }}>
                  Phone Number 📱
                </label>
                <input
                  type="tel"
                  required
                  className="input-field text-lg py-4"
                  placeholder="+91 98765 43210"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                />
                <p className="text-xs mt-1" style={{ color: '#93c5fd' }}>
                  📲 We'll send your daily checklist via WhatsApp
                </p>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2" style={{ color: '#e5e7eb' }}>
                  Patient's Name 💕
                </label>
                <input
                  type="text"
                  required
                  className="input-field text-lg py-4"
                  placeholder="Who are you caring for?"
                  value={formData.patientName}
                  onChange={(e) => setFormData({ ...formData, patientName: e.target.value })}
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-3" style={{ color: '#e5e7eb' }}>
                  Patient's Condition 🎯
                </label>
                <div className="space-y-3">
                  {CONDITIONS.map((cond) => (
                    <label
                      key={cond.value}
                      className="flex items-center gap-4 p-4 rounded-xl border-2 cursor-pointer transition-all"
                      style={{
                        background: formData.condition === cond.value ? 'rgba(59, 130, 246, 0.15)' : 'rgba(59, 130, 246, 0.05)',
                        borderColor: formData.condition === cond.value ? '#3b82f6' : 'rgba(59, 130, 246, 0.2)'
                      }}
                    >
                      <input
                        type="radio"
                        name="condition"
                        value={cond.value}
                        checked={formData.condition === cond.value}
                        onChange={(e) => setFormData({ ...formData, condition: e.target.value })}
                        className="sr-only"
                      />
                      <span className="text-2xl">{cond.icon}</span>
                      <div>
                        <p className="font-medium" style={{ color: '#ffffff' }}>{cond.label}</p>
                        <p className="text-sm" style={{ color: '#93c5fd' }}>{cond.description}</p>
                      </div>
                      {formData.condition === cond.value && (
                        <svg className="w-6 h-6 ml-auto" style={{ color: '#00d4ff' }} fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                        </svg>
                      )}
                    </label>
                  ))}
                </div>
              </div>

              <div className="rounded-xl p-4" style={{ background: 'rgba(40, 40, 60, 0.4)' }}>
                <label className="flex items-start gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={consent}
                    onChange={(e) => setConsent(e.target.checked)}
                    className="mt-1 w-5 h-5 rounded"
                    style={{ accentColor: '#00d4ff' }}
                  />
                  <div className="text-sm" style={{ color: '#e5e7eb' }}>
                    <p className="font-medium mb-1" style={{ color: '#ffffff' }}>🔒 Consent & Privacy</p>
                    <p style={{ color: '#93c5fd' }}>
                      I consent to CarerOS storing my care data to generate personalized care plans.
                      My data is stored securely in India and never shared without consent.
                    </p>
                  </div>
                </label>
              </div>

              <button
                type="submit"
                disabled={loading || !formData.condition}
                className="btn-primary w-full text-center text-lg py-4 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? (
                  <span className="flex items-center justify-center gap-2">
                    <svg className="animate-spin w-5 h-5" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                    </svg>
                    Setting up your care plan...
                  </span>
                ) : (
                  'Generate My Care Plan'
                )}
              </button>

              <div className="relative">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full" style={{ borderTop: '1px solid rgba(255, 255, 255, 0.1)' }}></div>
                </div>
                <div className="relative flex justify-center text-sm">
                  <span className="px-2" style={{ background: 'rgba(30, 30, 50, 0.8)', color: '#9ca3af' }}>or</span>
                </div>
              </div>

              <button
                type="button"
                onClick={handleDemo}
                className="btn-secondary w-full text-center text-lg py-4"
              >
                Try Demo Mode
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}