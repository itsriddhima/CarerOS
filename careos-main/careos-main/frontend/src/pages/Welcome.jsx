import { Link } from 'react-router-dom'

export default function Welcome() {
  return (
    <div className="min-h-screen" style={{ background: 'linear-gradient(135deg, #0a1628 0%, #0f2744 50%, #14365b 100%)' }}>
      <header style={{ background: 'rgba(15, 39, 68, 0.9)', borderBottom: '1px solid rgba(59, 130, 246, 0.3)' }}>
        <div className="max-w-7xl mx-auto px-8 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl flex items-center justify-center shadow-lg" style={{ background: 'linear-gradient(135deg, #3b82f6, #60a5fa)', boxShadow: '0 0 30px rgba(59, 130, 246, 0.4)' }}>
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
              </div>
              <div>
                <h1 className="text-2xl font-bold" style={{ color: '#ffffff' }}>CarerOS</h1>
                <p className="text-sm" style={{ color: '#60a5fa' }}>AI-Powered Caregiver Support</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <a
                href="https://wa.me/919876543210?text=Hi%2C%20I%27d%20like%20to%20learn%20about%20CarerOS"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary"
              >
                💬 Chat on WhatsApp
              </a>
              <Link to="/register" className="btn-primary">
                Get Started
              </Link>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-8 py-16">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium mb-6 border" style={{ background: 'rgba(59, 130, 246, 0.15)', color: '#60a5fa', borderColor: 'rgba(59, 130, 246, 0.3)' }}>
            <span className="w-2 h-2 rounded-full animate-pulse" style={{ background: '#3b82f6' }}></span>
            India's First Caregiver Support System
          </div>
          <h2 className="text-5xl font-bold mb-6 leading-tight" style={{ color: '#ffffff' }}>
            The AI Operating System for<br />
            <span style={{ background: 'linear-gradient(135deg, #3b82f6, #60a5fa)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
              10 Million Invisible Caregivers
            </span>
          </h2>
          <p className="text-xl max-w-3xl mx-auto mb-8" style={{ color: '#93c5fd' }}>
            Turn a terrified family member into a trained, supported, and monitored care partner — in under 2 minutes a day.
          </p>
          <div className="flex items-center justify-center gap-8 text-sm" style={{ color: '#93c5fd' }}>
            <span className="flex items-center gap-2">
              <svg className="w-5 h-5" style={{ color: '#22d3ee' }} fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              Doctor Recommended
            </span>
            <span className="flex items-center gap-2">
              <svg className="w-5 h-5" style={{ color: '#22d3ee' }} fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              100% Free for Caregivers
            </span>
            <span className="flex items-center gap-2">
              <svg className="w-5 h-5" style={{ color: '#22d3ee' }} fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              Reduces Hospital Readmissions
            </span>
          </div>
        </div>

        <div className="grid grid-cols-4 gap-8 mb-16">
          <div className="desktop-feature-card">
            <div className="w-16 h-16 rounded-2xl flex items-center justify-center mb-6" style={{ background: 'rgba(59, 130, 246, 0.2)' }}>
              <span className="text-3xl">📋</span>
            </div>
            <h3 className="text-xl font-bold mb-3" style={{ color: '#ffffff' }}>Daily Care Checklists</h3>
            <p style={{ color: '#93c5fd' }}>AI-generated, doctor-validated tasks personalized for your patient's condition. Complete in under 2 minutes.</p>
          </div>

          <div className="desktop-feature-card">
            <div className="w-16 h-16 rounded-2xl flex items-center justify-center mb-6" style={{ background: 'rgba(251, 191, 36, 0.2)' }}>
              <span className="text-3xl">🧠</span>
            </div>
            <h3 className="text-xl font-bold mb-3" style={{ color: '#ffffff' }}>Burnout Detection</h3>
            <p style={{ color: '#93c5fd' }}>Weekly wellness checks detect burnout before it breaks you. Get tone-aware support when you need it most.</p>
          </div>

          <div className="desktop-feature-card">
            <div className="w-16 h-16 rounded-2xl flex items-center justify-center mb-6" style={{ background: 'rgba(248, 113, 113, 0.2)' }}>
              <span className="text-3xl">🚨</span>
            </div>
            <h3 className="text-xl font-bold mb-3" style={{ color: '#ffffff' }}>24/7 Emergency Escalation</h3>
            <p style={{ color: '#93c5fd' }}>Red flag symptoms trigger instant SMS alerts to your doctor. Acknowledge within 15 minutes or we escalate.</p>
          </div>

          <div className="desktop-feature-card">
            <div className="w-16 h-16 rounded-2xl flex items-center justify-center mb-6" style={{ background: 'rgba(34, 211, 238, 0.2)' }}>
              <span className="text-3xl">👥</span>
            </div>
            <h3 className="text-xl font-bold mb-3" style={{ color: '#ffffff' }}>Peer Support Community</h3>
            <p style={{ color: '#93c5fd' }}>Connect with 10M+ caregivers who understand your journey. Read-only, clinician-moderated for safety.</p>
          </div>
        </div>

        <div className="rounded-3xl p-12 mb-16" style={{ background: 'linear-gradient(135deg, rgba(59, 130, 246, 0.2), rgba(96, 165, 250, 0.2))', border: '1px solid rgba(59, 130, 246, 0.3)' }}>
          <div className="grid grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-lg mb-2" style={{ color: '#60a5fa' }}>The Hidden Healthcare Crisis</p>
              <h3 className="text-3xl font-bold mb-4" style={{ color: '#ffffff' }}>68% of caregivers burn out within 6 months</h3>
              <p className="text-lg" style={{ color: '#93c5fd' }}>
                When the caregiver breaks, the patient returns to hospital. 10M+ Indians in this situation. Zero dedicated platforms. Zero training. Zero support.
              </p>
            </div>
            <div className="rounded-2xl p-8" style={{ background: 'rgba(15, 39, 68, 0.6)' }}>
              <p className="text-xl font-medium mb-4" style={{ color: '#ffffff' }}>30-day readmission costs hospitals</p>
              <p className="text-5xl font-bold mb-2" style={{ color: '#3b82f6' }}>₹20,000+</p>
              <p className="mb-6" style={{ color: '#60a5fa' }}>per case</p>
              <p style={{ color: '#93c5fd' }}>
                CarerOS prevents readmissions. Hospitals pay us to keep patients healthy.
              </p>
            </div>
          </div>
        </div>

        <div className="text-center mb-12">
          <h3 className="text-3xl font-bold mb-4" style={{ color: '#ffffff' }}>How It Works</h3>
          <p style={{ color: '#93c5fd' }}>Simple onboarding. Powerful results.</p>
        </div>

        <div className="grid grid-cols-8 gap-4 mb-16">
          <div className="text-center">
            <div className="w-16 h-16 rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4 text-white" style={{ background: 'linear-gradient(135deg, #3b82f6, #60a5fa)', boxShadow: '0 0 20px rgba(59, 130, 246, 0.4)' }}>1</div>
            <p className="text-sm font-medium" style={{ color: '#ffffff' }}>Hospital discharges patient</p>
            <p className="text-xs" style={{ color: '#93c5fd' }}>Doctor sends WhatsApp link</p>
          </div>
          <div className="flex items-center justify-center">
            <svg className="w-8 h-8" style={{ color: '#93c5fd' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </div>
          <div className="text-center">
            <div className="w-16 h-16 rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4 text-white" style={{ background: 'linear-gradient(135deg, #3b82f6, #60a5fa)', boxShadow: '0 0 20px rgba(59, 130, 246, 0.4)' }}>2</div>
            <p className="text-sm font-medium" style={{ color: '#ffffff' }}>Caregiver registers</p>
            <p className="text-xs" style={{ color: '#93c5fd' }}>2 minutes via WhatsApp or web</p>
          </div>
          <div className="flex items-center justify-center">
            <svg className="w-8 h-8" style={{ color: '#93c5fd' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </div>
          <div className="text-center">
            <div className="w-16 h-16 rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4 text-white" style={{ background: 'linear-gradient(135deg, #3b82f6, #60a5fa)', boxShadow: '0 0 20px rgba(59, 130, 246, 0.4)' }}>3</div>
            <p className="text-sm font-medium" style={{ color: '#ffffff' }}>AI generates care plan</p>
            <p className="text-xs" style={{ color: '#93c5fd' }}>Personalized daily checklist</p>
          </div>
          <div className="flex items-center justify-center">
            <svg className="w-8 h-8" style={{ color: '#93c5fd' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </div>
          <div className="text-center">
            <div className="w-16 h-16 rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4 text-white" style={{ background: 'linear-gradient(135deg, #3b82f6, #60a5fa)', boxShadow: '0 0 20px rgba(59, 130, 246, 0.4)' }}>4</div>
            <p className="text-sm font-medium" style={{ color: '#ffffff' }}>Daily check-ins</p>
            <p className="text-xs" style={{ color: '#93c5fd' }}>Tap to complete tasks</p>
          </div>
        </div>

        <div className="text-center mb-12">
          <h3 className="text-3xl font-bold mb-4" style={{ color: '#ffffff' }}>Ready to Transform Caregiving?</h3>
          <p className="mb-8 max-w-2xl mx-auto" style={{ color: '#93c5fd' }}>
            Join the first platform built for caregivers, not patients. Free forever for caregivers — hospitals and insurers pay for better outcomes.
          </p>
          <div className="flex items-center justify-center gap-4">
            <Link to="/register" className="btn-primary text-lg px-8 py-4">
              Get Started - It's Free
            </Link>
            <button
              onClick={() => {
                const demoData = {
                  id: 'demo-' + Date.now(),
                  name: 'Demo Caregiver',
                  phone: '+919876543210',
                  patient_name: 'Demo Patient',
                  condition: 'stroke',
                  created_at: new Date().toISOString()
                }
                localStorage.setItem('careos_caregiver', JSON.stringify(demoData))
                window.location.href = '/dashboard'
              }}
              className="btn-secondary text-lg px-8 py-4"
            >
              Try Demo Mode
            </button>
          </div>
        </div>
      </main>

      <footer className="py-12" style={{ background: 'rgba(10, 22, 40, 0.9)', borderTop: '1px solid rgba(59, 130, 246, 0.2)' }}>
        <div className="max-w-7xl mx-auto px-8">
          <div className="flex items-center justify-center gap-3 mb-8">
            <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: 'linear-gradient(135deg, #3b82f6, #60a5fa)' }}>
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
              </svg>
            </div>
            <span className="font-bold text-lg" style={{ color: '#ffffff' }}>CarerOS</span>
          </div>
          <div className="text-center" style={{ color: '#93c5fd' }}>
            <p>© 2024 CarerOS. Built for India's 10 Million Invisible Caregivers.</p>
            <p className="mt-2">Track: Caregiver Support | Stack: Claude AI + Supabase + Railway</p>
          </div>
        </div>
      </footer>
    </div>
  )
}