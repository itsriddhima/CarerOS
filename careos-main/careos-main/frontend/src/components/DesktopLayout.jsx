import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useState, useEffect } from 'react'

const navItems = [
  { path: '/dashboard', label: 'Dashboard', icon: '🏠' },
  { path: '/checklist', label: 'Care Plan', icon: '📋' },
  { path: '/burnout', label: 'Wellness', icon: '🧠' },
  { path: '/report-symptom', label: 'Report Symptom', icon: '🚨' },
  { path: '/community', label: 'Community', icon: '👥' }
]

export default function DesktopLayout({ children, caregiver }) {
  const location = useLocation()
  const navigate = useNavigate()
  const [burnoutScore, setBurnoutScore] = useState(null)

  useEffect(() => {
    if (caregiver) {
      const savedBurnout = localStorage.getItem(`careos_burnout_${caregiver.id}`)
      if (savedBurnout) {
        const burnout = JSON.parse(savedBurnout)
        const burnoutDate = new Date(burnout.date)
        const daysSince = Math.floor((Date.now() - burnoutDate.getTime()) / (1000 * 60 * 60 * 24))
        if (daysSince <= 7) {
          setBurnoutScore(burnout.score)
        }
      }
    }
  }, [caregiver])

  const handleLogout = () => {
    localStorage.removeItem('careos_caregiver')
    navigate('/')
  }

  const getGreeting = () => {
    const hour = new Date().getHours()
    if (hour < 12) return 'Good morning'
    if (hour < 17) return 'Good afternoon'
    return 'Good evening'
  }

  return (
    <div className="desktop-layout">
      <aside className="desktop-sidebar">
        <div className="desktop-nav-header">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-gradient-to-br from-primary-500 to-primary-700 rounded-xl flex items-center justify-center">
              <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
              </svg>
            </div>
            <div>
              <h1 className="text-xl font-bold text-gray-900">CarerOS</h1>
              <p className="text-xs text-gray-500">AI Caregiver Support</p>
            </div>
          </div>
          {caregiver && (
            <div className="bg-primary-50 rounded-xl p-3">
              <p className="text-sm font-medium text-primary-800">{getGreeting()}</p>
              <p className="text-xs text-primary-600">{caregiver.name}</p>
              <p className="text-xs text-gray-500 mt-1">
                Caring for {caregiver.patient_name}
              </p>
            </div>
          )}
        </div>

        <nav className="flex-1 py-4">
          {navItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={`desktop-nav-item ${location.pathname === item.path ? 'active' : ''}`}
            >
              <span className="text-xl">{item.icon}</span>
              <span className="font-medium">{item.label}</span>
            </Link>
          ))}
        </nav>

        <div className="desktop-nav-footer">
          {burnoutScore && (
            <div className="mb-4 p-3 bg-gray-50 rounded-xl">
              <p className="text-xs text-gray-500 mb-1">Wellness Score</p>
              <div className="flex items-center gap-2">
                <span className={`text-lg font-bold ${
                  burnoutScore >= 7 ? 'text-red-500' :
                  burnoutScore >= 4 ? 'text-amber-500' : 'text-green-500'
                }`}>
                  {burnoutScore}/10
                </span>
                <span className={`text-xs px-2 py-0.5 rounded-full ${
                  burnoutScore >= 7 ? 'bg-red-100 text-red-700' :
                  burnoutScore >= 4 ? 'bg-amber-100 text-amber-700' : 'bg-green-100 text-green-700'
                }`}>
                  {burnoutScore >= 7 ? 'High' : burnoutScore >= 4 ? 'Moderate' : 'Low'}
                </span>
              </div>
            </div>
          )}
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-4 py-3 text-gray-600 hover:text-gray-800 hover:bg-gray-100 rounded-xl transition-all"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
            </svg>
            <span className="font-medium">Logout</span>
          </button>
        </div>
      </aside>

      <main className="desktop-main">
        {children}
      </main>
    </div>
  )
}