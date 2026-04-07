import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import DesktopLayout from '../components/DesktopLayout'

const CARE_TEMPLATES = {
  stroke: {
    daily: [
      { id: 1, task: 'Give morning medication (anticoagulant)', category: 'medication', time: '08:00' },
      { id: 2, task: 'Assist with morning physiotherapy exercises', category: 'physio', time: '09:00' },
      { id: 3, task: 'Prepare soft breakfast and help with feeding', category: 'nutrition', time: '08:30' },
      { id: 4, task: 'Check blood pressure and record', category: 'vitals', time: '10:00' },
      { id: 5, task: 'Give afternoon medication', category: 'medication', time: '14:00' },
      { id: 6, task: 'Assist with afternoon walk or leg exercises', category: 'physio', time: '16:00' },
      { id: 7, task: 'Prepare dinner and help with feeding', category: 'nutrition', time: '19:00' },
      { id: 8, task: 'Give evening medication', category: 'medication', time: '20:00' },
      { id: 9, task: 'Check for bed sores and reposition patient', category: 'watch', time: '21:00' },
      { id: 10, task: 'Give night medication (if prescribed)', category: 'medication', time: '22:00' }
    ],
    watchouts: [
      'Sudden weakness on one side of body',
      'Difficulty speaking or understanding',
      'Vision problems or severe headache',
      'Loss of balance or coordination'
    ]
  },
  dementia: {
    daily: [
      { id: 1, task: 'Give morning medication (memory/dementia meds)', category: 'medication', time: '08:00' },
      { id: 2, task: 'Morning orientation - remind of day, date, location', category: 'cognitive', time: '09:00' },
      { id: 3, task: 'Prepare breakfast and assist with eating', category: 'nutrition', time: '08:30' },
      { id: 4, task: 'Engage in memory games or conversation', category: 'cognitive', time: '10:00' },
      { id: 5, task: 'Give afternoon medication', category: 'medication', time: '14:00' },
      { id: 6, task: 'Prepare lunch and assist with eating', category: 'nutrition', time: '13:00' },
      { id: 7, task: 'Afternoon rest period with calming music', category: 'wellness', time: '15:00' },
      { id: 8, task: 'Prepare dinner and assist with eating', category: 'nutrition', time: '19:00' },
      { id: 9, task: 'Give evening medication', category: 'medication', time: '20:00' },
      { id: 10, task: 'Evening relaxation - gentle massage or reading', category: 'wellness', time: '21:00' }
    ],
    watchouts: [
      'Sudden aggression or agitation',
      'Not recognizing familiar people',
      'Wandering or getting lost',
      'Falls or physical distress',
      'Refusing to eat or drink'
    ]
  },
  cancer: {
    daily: [
      { id: 1, task: 'Give morning medication (chemo/radiation meds as per schedule)', category: 'medication', time: '08:00' },
      { id: 2, task: 'Prepare nutritional breakfast', category: 'nutrition', time: '08:30' },
      { id: 3, task: 'Record temperature and any side effects', category: 'vitals', time: '09:00' },
      { id: 4, task: 'Help with light activity or short walk', category: 'physio', time: '10:00' },
      { id: 5, task: 'Give afternoon medication (if required)', category: 'medication', time: '14:00' },
      { id: 6, task: 'Prepare lunch - focus on high protein', category: 'nutrition', time: '13:00' },
      { id: 7, task: 'Prepare dinner - focus on nutrition', category: 'nutrition', time: '19:00' },
      { id: 8, task: 'Give evening medication', category: 'medication', time: '20:00' },
      { id: 9, task: 'Check for nausea, pain levels, fatigue', category: 'watch', time: '21:00' },
      { id: 10, task: 'Log pain scale (1-10) for doctor review', category: 'vitals', time: '21:00' }
    ],
    watchouts: [
      'Uncontrolled pain despite medication',
      'Blood in urine or stool',
      'Difficulty breathing',
      'High fever above 101°F',
      'Severe nausea/vomiting',
      'Unable to keep fluids down'
    ]
  }
}

const CATEGORY_COLORS = {
  medication: 'bg-blue-500/30 text-blue-300 border border-blue-400/50',
  vitals: 'bg-purple-500/30 text-purple-300 border border-purple-400/50',
  nutrition: 'bg-orange-500/30 text-orange-300 border border-orange-400/50',
  physio: 'bg-green-500/30 text-green-300 border border-green-400/50',
  cognitive: 'bg-yellow-500/30 text-yellow-300 border border-yellow-400/50',
  wellness: 'bg-pink-500/30 text-pink-300 border border-pink-400/50',
  watch: 'bg-red-500/30 text-red-300 border border-red-400/50'
}

export default function Dashboard() {
  const navigate = useNavigate()
  const [caregiver, setCaregiver] = useState(null)
  const [tasks, setTasks] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const stored = localStorage.getItem('careos_caregiver')
    if (!stored) {
      navigate('/')
      return
    }

    const data = JSON.parse(stored)
    setCaregiver(data)

    const template = CARE_TEMPLATES[data.condition] || CARE_TEMPLATES.stroke
    setTasks(template.daily.map(t => ({ ...t, completed: false })))

    const savedProgress = localStorage.getItem(`careos_progress_${data.id}`)
    if (savedProgress) {
      const progress = JSON.parse(savedProgress)
      const today = new Date().toDateString()
      if (progress.date === today) {
        setTasks(prev => prev.map(t => ({
          ...t,
          completed: progress.completedTasks.includes(t.id)
        })))
      }
    }

    setLoading(false)
  }, [navigate])

  const toggleTask = (taskId) => {
    setTasks(prev => prev.map(t =>
      t.id === taskId ? { ...t, completed: !t.completed } : t
    ))
  }

  useEffect(() => {
    if (caregiver && tasks.length > 0) {
      const completedIds = tasks.filter(t => t.completed).map(t => t.id)
      localStorage.setItem(`careos_progress_${caregiver.id}`, JSON.stringify({
        date: new Date().toDateString(),
        completedTasks: completedIds
      }))
    }
  }, [tasks, caregiver])

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="w-20 h-20 mx-auto mb-6 rounded-2xl flex items-center justify-center animate-pulse" style={{ background: 'linear-gradient(135deg, #3b82f6, #60a5fa)', boxShadow: '0 0 40px rgba(59, 130, 246, 0.4)' }}>
            <svg className="w-12 h-12 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
            </svg>
          </div>
          <p style={{ color: '#93c5fd' }}>Loading your care dashboard...</p>
        </div>
      </div>
    )
  }

  const completedCount = tasks.filter(t => t.completed).length
  const progress = tasks.length > 0 ? Math.round((completedCount / tasks.length) * 100) : 0
  const isComplete = progress === 100
  const conditionInfo = CARE_TEMPLATES[caregiver?.condition] || CARE_TEMPLATES.stroke

  return (
    <DesktopLayout caregiver={caregiver}>
      <div className="desktop-content">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2" style={{ color: '#ffffff' }}>Dashboard</h1>
          <p className="text-sm" style={{ color: '#93c5fd' }}>Track daily care tasks and patient wellbeing</p>
        </div>

        <div className="grid grid-cols-4 gap-6 mb-8">
          <div className="desktop-stat-card" style={{ background: 'rgba(59, 130, 246, 0.1)', border: '1px solid rgba(59, 130, 246, 0.2)' }}>
            <p className="text-sm mb-1" style={{ color: '#93c5fd' }}>Today's Progress</p>
            <p className="desktop-stat-value">{progress}%</p>
            <p className="text-sm mt-1" style={{ color: '#93c5fd' }}>{completedCount} of {tasks.length} tasks</p>
          </div>

          <div className="desktop-stat-card">
            <p className="text-sm mb-1" style={{ color: '#93c5fd' }}>Patient Condition</p>
            <p className="text-2xl font-bold capitalize" style={{ color: '#ffffff' }}>{caregiver?.condition}</p>
            <p className="text-sm mt-1" style={{ color: '#93c5fd' }}>{caregiver?.patient_name}</p>
          </div>

          <div className="desktop-stat-card">
            <p className="text-sm mb-1" style={{ color: '#93c5fd' }}>Tasks Remaining</p>
            <p className="text-2xl font-bold" style={{ color: '#fbbf24' }}>{tasks.length - completedCount}</p>
            <p className="text-sm mt-1" style={{ color: '#93c5fd' }}>Complete in ~2 mins</p>
          </div>

          <div className="desktop-stat-card">
            <p className="text-sm mb-1" style={{ color: '#93c5fd' }}>Status</p>
            <div className="flex items-center gap-2 mt-1">
              <span className={`w-3 h-3 rounded-full ${isComplete ? 'bg-green-400' : 'bg-amber-400'}`}></span>
              <p className="text-lg font-semibold" style={{ color: '#ffffff' }}>{isComplete ? 'All Done!' : 'In Progress'}</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-8">
          <div className="col-span-2">
            <div className="desktop-stat-card">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold" style={{ color: '#ffffff' }}>Today's Care Tasks</h2>
                <span className="text-sm" style={{ color: '#93c5fd' }}>
                  {caregiver?.condition?.toUpperCase()} CARE PLAN
                </span>
              </div>

              <div className="space-y-3">
                {tasks.map((task) => (
                  <div
                    key={task.id}
                    onClick={() => toggleTask(task.id)}
                    className={`desktop-task-item cursor-pointer ${task.completed ? 'completed' : ''}`}
                  >
                    <div className={`w-8 h-8 rounded-xl border-2 flex items-center justify-center transition-all ${
                      task.completed
                        ? 'bg-green-400 border-green-400'
                        : 'border-blue-400/50 hover:border-blue-400'
                    }`}>
                      {task.completed && (
                        <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                        </svg>
                      )}
                    </div>
                    <div className="flex-1">
                      <p className={`font-medium ${task.completed ? 'text-green-400 line-through' : ''}`} style={{ color: task.completed ? undefined : '#ffffff' }}>
                        {task.task}
                      </p>
                      <div className="flex items-center gap-3 mt-1">
                        <span className="text-xs" style={{ color: '#93c5fd' }}>{task.time}</span>
                        <span className={`text-xs px-2 py-0.5 rounded-full ${CATEGORY_COLORS[task.category]}`}>
                          {task.category}
                        </span>
                      </div>
                    </div>
                    {task.completed && (
                      <span className="text-green-400 text-sm font-medium">Done</span>
                    )}
                  </div>
                ))}
              </div>

              {isComplete && (
                <div className="mt-6 p-4 rounded-xl text-center" style={{ background: 'rgba(34, 211, 238, 0.1)', border: '1px solid rgba(34, 211, 238, 0.2)' }}>
                  <p className="text-lg font-medium" style={{ color: '#22d3ee' }}>🎉 Great job! All tasks complete for today!</p>
                  <p className="text-sm mt-1" style={{ color: '#93c5fd' }}>You're doing an amazing job caring for {caregiver?.patient_name}</p>
                </div>
              )}
            </div>
          </div>

          <div className="space-y-6">
            <div className="desktop-stat-card" style={{ background: 'rgba(251, 191, 36, 0.1)', border: '1px solid rgba(251, 191, 36, 0.2)' }}>
              <h3 className="font-semibold mb-4 flex items-center gap-2" style={{ color: '#fbbf24' }}>
                <span className="text-xl">⚠️</span> Red Flags to Watch For
              </h3>
              <ul className="space-y-2">
                {conditionInfo.watchouts.map((flag, i) => (
                  <li key={i} className="text-sm flex items-start gap-2" style={{ color: '#fcd34d' }}>
                    <span style={{ color: '#fbbf24' }}>•</span>
                    {flag}
                  </li>
                ))}
              </ul>
            </div>

            <div className="desktop-stat-card">
              <h3 className="font-semibold mb-4" style={{ color: '#ffffff' }}>Quick Actions</h3>
              <div className="space-y-3">
                <button
                  onClick={() => navigate('/report-symptom')}
                  className="w-full btn-emergency flex items-center justify-center gap-2"
                >
                  <span>🚨</span> Report Symptom
                </button>
                <button
                  onClick={() => navigate('/checklist')}
                  className="w-full btn-secondary flex items-center justify-center gap-2"
                >
                  <span>📋</span> View Full Care Plan
                </button>
                <button
                  onClick={() => navigate('/community')}
                  className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl transition-all font-medium"
                  style={{ background: 'rgba(34, 211, 238, 0.2)', color: '#22d3ee', border: '1px solid rgba(34, 211, 238, 0.3)' }}
                >
                  <span>👥</span> Community Support
                </button>
              </div>
            </div>

            <div className="desktop-stat-card" style={{ background: 'rgba(59, 130, 246, 0.1)' }}>
              <h3 className="font-semibold mb-3" style={{ color: '#ffffff' }}>Weekly Wellness</h3>
              <p className="text-sm mb-3" style={{ color: '#93c5fd' }}>Take the burnout assessment to track your wellbeing</p>
              <button
                onClick={() => navigate('/burnout')}
                className="w-full btn-primary"
              >
                Take Wellness Check
              </button>
            </div>

            <div className="desktop-stat-card" style={{ background: 'rgba(34, 211, 238, 0.1)', border: '1px solid rgba(34, 211, 238, 0.2)' }}>
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: 'rgba(34, 211, 238, 0.2)' }}>
                  <span className="text-xl">📊</span>
                </div>
                <div>
                  <p className="font-semibold" style={{ color: '#ffffff' }}>Weekly Report</p>
                  <p className="text-xs" style={{ color: '#93c5fd' }}>Sent to doctor every Sunday</p>
                </div>
              </div>
              <p className="text-sm" style={{ color: '#93c5fd' }}>
                Your daily check-ins help generate meaningful reports for your care team.
              </p>
            </div>
          </div>
        </div>
      </div>
    </DesktopLayout>
  )
}