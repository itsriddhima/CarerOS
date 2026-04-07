import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import DesktopLayout from '../components/DesktopLayout'

const CONDITION_DETAILS = {
  stroke: {
    name: 'Stroke Recovery',
    description: 'Post-stroke care focuses on rehabilitation, preventing complications, and supporting recovery.',
    tips: [
      'Keep the environment calm and quiet during recovery',
      'Help with gentle range-of-motion exercises multiple times a day',
      'Watch for signs of depression - common after stroke',
      'Celebrate small improvements in mobility and speech'
    ]
  },
  dementia: {
    name: 'Dementia Care',
    description: 'Dementia care focuses on safety, maintaining dignity, and creating structured routines.',
    tips: [
      'Maintain consistent daily routines to reduce anxiety',
      'Use simple, clear instructions and visual cues',
      'Focus on emotions rather than facts',
      'Ensure home safety - remove hazards, consider locks'
    ]
  },
  cancer: {
    name: 'Cancer Care',
    description: 'Cancer care during treatment focuses on managing side effects, nutrition, and emotional support.',
    tips: [
      'Small, frequent meals often work better than large ones',
      'Keep a symptom diary to share with the medical team',
      'Rest is crucial - do not feel guilty about needing rest',
      'Treatment side effects come and go - tomorrow may be better'
    ]
  }
}

const FULL_CARE_TASKS = {
  stroke: [
    { id: 1, task: 'Give morning medication (anticoagulant)', category: 'medication', time: '08:00' },
    { id: 2, task: 'Assist with morning physiotherapy exercises', category: 'physio', time: '09:00' },
    { id: 3, task: 'Prepare soft breakfast and help with feeding', category: 'nutrition', time: '08:30' },
    { id: 4, task: 'Check blood pressure and record', category: 'vitals', time: '10:00' },
    { id: 5, task: 'Morning conversation and mental stimulation', category: 'cognitive', time: '10:30' },
    { id: 6, task: 'Give afternoon medication', category: 'medication', time: '14:00' },
    { id: 7, task: 'Assist with afternoon walk or leg exercises', category: 'physio', time: '16:00' },
    { id: 8, task: 'Prepare dinner and help with feeding', category: 'nutrition', time: '19:00' },
    { id: 9, task: 'Give evening medication', category: 'medication', time: '20:00' },
    { id: 10, task: 'Check for bed sores and reposition patient', category: 'watch', time: '21:00' },
    { id: 11, task: 'Give night medication (if prescribed)', category: 'medication', time: '22:00' },
    { id: 12, task: 'Ensure patient is comfortable for sleep', category: 'wellness', time: '22:30' }
  ],
  dementia: [
    { id: 1, task: 'Give morning medication (memory/dementia meds)', category: 'medication', time: '08:00' },
    { id: 2, task: 'Morning orientation - remind of day, date, location', category: 'cognitive', time: '09:00' },
    { id: 3, task: 'Prepare breakfast and assist with eating', category: 'nutrition', time: '08:30' },
    { id: 4, task: 'Engage in memory games or conversation', category: 'cognitive', time: '10:00' },
    { id: 5, task: 'Morning activities - music, reading, puzzles', category: 'cognitive', time: '10:30' },
    { id: 6, task: 'Give afternoon medication', category: 'medication', time: '14:00' },
    { id: 7, task: 'Prepare lunch and assist with eating', category: 'nutrition', time: '13:00' },
    { id: 8, task: 'Afternoon rest period with calming music', category: 'wellness', time: '15:00' },
    { id: 9, task: 'Prepare dinner and assist with eating', category: 'nutrition', time: '19:00' },
    { id: 10, task: 'Give evening medication', category: 'medication', time: '20:00' },
    { id: 11, task: 'Evening relaxation - gentle massage or reading', category: 'wellness', time: '21:00' },
    { id: 12, task: 'Prepare for bed - calming routine', category: 'wellness', time: '21:30' }
  ],
  cancer: [
    { id: 1, task: 'Give morning medication (chemo/radiation meds as per schedule)', category: 'medication', time: '08:00' },
    { id: 2, task: 'Prepare nutritional breakfast', category: 'nutrition', time: '08:30' },
    { id: 3, task: 'Record temperature and any side effects', category: 'vitals', time: '09:00' },
    { id: 4, task: 'Help with light activity or short walk', category: 'physio', time: '10:00' },
    { id: 5, task: 'Morning journaling or relaxation', category: 'wellness', time: '10:30' },
    { id: 6, task: 'Give afternoon medication (if required)', category: 'medication', time: '14:00' },
    { id: 7, task: 'Prepare lunch - focus on high protein', category: 'nutrition', time: '13:00' },
    { id: 8, task: 'Prepare dinner - focus on nutrition', category: 'nutrition', time: '19:00' },
    { id: 9, task: 'Give evening medication', category: 'medication', time: '20:00' },
    { id: 10, task: 'Check for nausea, pain levels, fatigue', category: 'watch', time: '21:00' },
    { id: 11, task: 'Log pain scale (1-10) for doctor review', category: 'vitals', time: '21:00' },
    { id: 12, task: 'Evening relaxation and rest', category: 'wellness', time: '21:30' }
  ]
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

export default function Checklist() {
  const navigate = useNavigate()
  const [caregiver, setCaregiver] = useState(null)
  const [tasks, setTasks] = useState([])
  const [filter, setFilter] = useState('all')

  useEffect(() => {
    const stored = localStorage.getItem('careos_caregiver')
    if (!stored) {
      navigate('/')
      return
    }

    const data = JSON.parse(stored)
    setCaregiver(data)

    const conditionTasks = FULL_CARE_TASKS[data.condition] || FULL_CARE_TASKS.stroke

    const savedProgress = localStorage.getItem(`careos_progress_${data.id}`)
    if (savedProgress) {
      const progress = JSON.parse(savedProgress)
      const today = new Date().toDateString()
      if (progress.date === today) {
        setTasks(conditionTasks.map(t => ({
          ...t,
          completed: progress.completedTasks.includes(t.id)
        })))
      } else {
        setTasks(conditionTasks)
      }
    } else {
      setTasks(conditionTasks)
    }
  }, [navigate])

  const toggleTask = (taskId) => {
    setTasks(prev => prev.map(t =>
      t.id === taskId ? { ...t, completed: !t.completed } : t
    ))
  }

  const filteredTasks = filter === 'all'
    ? tasks
    : tasks.filter(t => t.category === filter)

  const completedCount = tasks.filter(t => t.completed).length

  if (!caregiver) {
    return null
  }

  const conditionInfo = CONDITION_DETAILS[caregiver.condition] || CONDITION_DETAILS.stroke

  return (
    <DesktopLayout caregiver={caregiver}>
      <div className="desktop-content">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Full Care Plan</h1>
          <p className="text-gray-600">Complete overview for {caregiver.patient_name}</p>
        </div>

        <div className="grid grid-cols-3 gap-8">
          <div className="col-span-2">
            <div className="desktop-stat-card">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-gray-900">All Tasks</h2>
                <div className="flex items-center gap-4">
                  <span className="text-sm text-gray-500">
                    {completedCount}/{tasks.length} completed
                  </span>
                  <button
                    onClick={() => navigate('/dashboard')}
                    className="btn-primary text-sm"
                  >
                    Back to Dashboard
                  </button>
                </div>
              </div>

              <div className="flex gap-2 mb-6 flex-wrap">
                {[
                  { value: 'all', label: 'All' },
                  { value: 'medication', label: '💊 Meds' },
                  { value: 'nutrition', label: '🍽️ Food' },
                  { value: 'physio', label: '🏃 Physio' },
                  { value: 'vitals', label: '📊 Vitals' },
                  { value: 'wellness', label: '🧘 Wellness' },
                  { value: 'watch', label: '👁️ Watch' }
                ].map((f) => (
                  <button
                    key={f.value}
                    onClick={() => setFilter(f.value)}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                      filter === f.value
                        ? 'bg-primary-600 text-white'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    {f.label}
                  </button>
                ))}
              </div>

              <div className="space-y-3">
                {filteredTasks.map((task) => (
                  <div
                    key={task.id}
                    onClick={() => toggleTask(task.id)}
                    className={`desktop-task-item cursor-pointer ${task.completed ? 'completed' : ''}`}
                  >
                    <div className={`w-8 h-8 rounded-xl border-2 flex items-center justify-center transition-all ${
                      task.completed
                        ? 'bg-green-500 border-green-500'
                        : 'border-gray-300 hover:border-primary-400'
                    }`}>
                      {task.completed && (
                        <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                        </svg>
                      )}
                    </div>
                    <div className="flex-1">
                      <p className={`font-medium ${task.completed ? 'text-green-700 line-through' : 'text-gray-800'}`}>
                        {task.task}
                      </p>
                      <div className="flex items-center gap-3 mt-1">
                        <span className="text-xs text-gray-500">{task.time}</span>
                        <span className={`text-xs px-2 py-0.5 rounded-full ${CATEGORY_COLORS[task.category]}`}>
                          {task.category}
                        </span>
                      </div>
                    </div>
                    {task.completed && (
                      <span className="text-green-600 text-sm font-medium">Done</span>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="desktop-stat-card bg-gradient-to-br from-primary-50 to-blue-50 border border-primary-100">
              <h3 className="font-semibold text-primary-800 mb-2">{conditionInfo.name}</h3>
              <p className="text-sm text-primary-700 mb-4">{conditionInfo.description}</p>
              <div className="flex items-center gap-2">
                <span className="px-3 py-1 bg-primary-200 text-primary-800 rounded-full text-sm font-medium">
                  {caregiver.condition.toUpperCase()}
                </span>
                <span className="text-sm text-primary-600">Care Plan</span>
              </div>
            </div>

            <div className="desktop-stat-card">
              <h3 className="font-semibold text-gray-900 mb-4">💡 Care Tips</h3>
              <ul className="space-y-3">
                {conditionInfo.tips.map((tip, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-gray-600">
                    <span className="text-primary-500 mt-0.5">•</span>
                    {tip}
                  </li>
                ))}
              </ul>
            </div>

            <div className="desktop-stat-card bg-gray-50">
              <h3 className="font-semibold text-gray-900 mb-3">Task Categories</h3>
              <div className="space-y-2">
                {Object.entries(CATEGORY_COLORS).map(([cat, color]) => {
                  const count = tasks.filter(t => t.category === cat).length
                  return (
                    <div key={cat} className="flex items-center justify-between">
                      <span className={`text-xs px-2 py-1 rounded-full ${color}`}>{cat}</span>
                      <span className="text-sm text-gray-600">{count} tasks</span>
                    </div>
                  )
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </DesktopLayout>
  )
}