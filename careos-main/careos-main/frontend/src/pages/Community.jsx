import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import DesktopLayout from '../components/DesktopLayout'

const COMMUNITY_POSTS = [
  {
    author: 'Priya S.',
    condition: 'stroke',
    content: 'My father had a stroke 3 months ago. The first month was the hardest. Remember - recovery is a marathon, not a sprint. Take it one day at a time. You are doing great! 💪❤️',
    likes: 42,
    time: '2 hours ago'
  },
  {
    author: 'Anil K.',
    condition: 'dementia',
    content: 'To everyone caring for a loved one with dementia - you are not alone. My mother forgets things, but she still smiles when I sing her favorite songs. Focus on the moments of joy. 🌸💕',
    likes: 67,
    time: '4 hours ago'
  },
  {
    author: 'Sunita R.',
    condition: 'cancer',
    content: 'Chemotherapy days are tough. I learned to pack favorite snacks, a warm blanket, and puzzle books. Small comforts make a big difference. 🍪📚✨',
    likes: 53,
    time: '6 hours ago'
  },
  {
    author: 'Vikram J.',
    condition: 'stroke',
    content: 'Physiotherapy exercises felt pointless at first. But after 6 weeks, my uncle took his first steps. Consistency is key. Do not give up! 🏃‍♂️🔥',
    likes: 38,
    time: '1 day ago'
  },
  {
    author: 'Meera P.',
    condition: 'general',
    content: 'Reminder to all caregivers: You cannot pour from an empty cup. Take breaks. Accept help. Your health matters too. ☕💚🌟',
    likes: 89,
    time: '1 day ago'
  }
]

const EMOJI_SUGGESTIONS = ['❤️', '💪', '🙏', '✨', '🌟', '💚', '☕', '🌸', '🔥', '💕', '📚', '🍪']

export default function Community() {
  const navigate = useNavigate()
  const [caregiver, setCaregiver] = useState(null)
  const [posts, setPosts] = useState([])
  const [filter, setFilter] = useState('all')
  const [showComposer, setShowComposer] = useState(false)
  const [newPost, setNewPost] = useState('')
  const [selectedCondition, setSelectedCondition] = useState('general')

  useEffect(() => {
    const stored = localStorage.getItem('careos_caregiver')
    if (!stored) {
      navigate('/')
      return
    }

    const data = JSON.parse(stored)
    setCaregiver(data)
    setSelectedCondition(data.condition || 'general')
    setPosts(COMMUNITY_POSTS)
  }, [navigate])

  const filteredPosts = filter === 'all'
    ? posts
    : posts.filter(p => p.condition === filter)

  const handleSubmitPost = () => {
    if (!newPost.trim()) return

    const post = {
      author: caregiver?.name || 'You',
      condition: selectedCondition,
      content: newPost + ' ✨',
      likes: 0,
      time: 'Just now'
    }

    setPosts([post, ...posts])
    setNewPost('')
    setShowComposer(false)
  }

  const addEmoji = (emoji) => {
    setNewPost(prev => prev + emoji)
  }

  return (
    <DesktopLayout caregiver={caregiver}>
      <div className="desktop-content">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2" style={{ color: '#ffffff' }}>
            👥 Community Hub 💬
          </h1>
          <p style={{ color: '#bfdbfe' }}>
            Connect with 10 million caregivers who understand your journey! 🌟
          </p>
        </div>

        <div className="grid grid-cols-3 gap-8">
          <div className="col-span-2 space-y-6">
            <div className="desktop-stat-card">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold" style={{ color: '#ffffff' }}>
                  📝 Recent Posts
                </h2>
                <button
                  onClick={() => setShowComposer(!showComposer)}
                  className="btn-primary text-sm py-2 px-4"
                >
                  {showComposer ? '❌ Cancel' : '✍️ Write Post'}
                </button>
              </div>

              {showComposer && (
                <div className="mb-6 p-6 rounded-xl" style={{ background: 'rgba(59, 130, 246, 0.1)', border: '1px solid rgba(59, 130, 246, 0.3)' }}>
                  <h3 className="font-bold mb-4" style={{ color: '#ffffff' }}>✨ Share Your Story 💭</h3>
                  <textarea
                    className="input-field h-32 resize-none mb-4"
                    placeholder="What's on your mind today? Share your experience, tips, or encouragement... 💪"
                    value={newPost}
                    onChange={(e) => setNewPost(e.target.value)}
                  />
                  <div className="flex flex-wrap gap-2 mb-4">
                    <span className="text-sm mr-2" style={{ color: '#93c5fd' }}>Add emojis:</span>
                    {EMOJI_SUGGESTIONS.map((emoji) => (
                      <button
                        key={emoji}
                        onClick={() => addEmoji(emoji)}
                        className="w-10 h-10 rounded-lg text-xl flex items-center justify-center transition-all hover:scale-110"
                        style={{ background: 'rgba(59, 130, 246, 0.2)', border: '1px solid rgba(59, 130, 246, 0.3)' }}
                      >
                        {emoji}
                      </button>
                    ))}
                  </div>
                  <div className="flex gap-3">
                    <select
                      value={selectedCondition}
                      onChange={(e) => setSelectedCondition(e.target.value)}
                      className="input-field py-2 w-auto"
                      style={{ background: 'rgba(15, 39, 68, 0.8)' }}
                    >
                      <option value="stroke">🧠 Stroke</option>
                      <option value="dementia">👵 Dementia</option>
                      <option value="cancer">🎗️ Cancer</option>
                      <option value="general">💚 General</option>
                    </select>
                    <button
                      onClick={handleSubmitPost}
                      disabled={!newPost.trim()}
                      className="btn-primary disabled:opacity-50"
                    >
                      🚀 Share Post
                    </button>
                  </div>
                </div>
              )}

              <div className="flex gap-2 mb-6 flex-wrap">
                {[
                  { value: 'all', label: '🌟 All Posts' },
                  { value: 'stroke', label: '🧠 Stroke' },
                  { value: 'dementia', label: '👵 Dementia' },
                  { value: 'cancer', label: '🎗️ Cancer' }
                ].map((f) => (
                  <button
                    key={f.value}
                    onClick={() => setFilter(f.value)}
                    className="px-4 py-2 rounded-lg text-sm font-medium transition-all"
                    style={{
                      background: filter === f.value ? '#3b82f6' : 'rgba(59, 130, 246, 0.15)',
                      color: filter === f.value ? '#ffffff' : '#93c5fd',
                      border: '1px solid rgba(59, 130, 246, 0.3)'
                    }}
                  >
                    {f.label}
                  </button>
                ))}
              </div>

              <div className="space-y-4">
                {filteredPosts.map((post, i) => (
                  <div key={i} className="rounded-xl p-6 transition-all" style={{ background: 'rgba(59, 130, 246, 0.08)', border: '1px solid rgba(59, 130, 246, 0.2)' }}>
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-12 h-12 rounded-full flex items-center justify-center text-xl" style={{ background: 'rgba(59, 130, 246, 0.3)' }}>
                        {post.author.charAt(0)} ✨
                      </div>
                      <div>
                        <p className="font-bold" style={{ color: '#ffffff' }}>{post.author} 💪</p>
                        <p className="text-xs uppercase" style={{ color: '#60a5fa' }}>{post.condition === 'stroke' ? '🧠' : post.condition === 'dementia' ? '👵' : post.condition === 'cancer' ? '🎗️' : '💚'} {post.condition}</p>
                      </div>
                      <span className="ml-auto text-sm" style={{ color: '#60a5fa' }}>🕐 {post.time}</span>
                    </div>
                    <p className="mb-4 text-lg leading-relaxed" style={{ color: '#e0f2fe' }}>{post.content}</p>
                    <div className="flex items-center justify-between pt-4" style={{ borderTop: '1px solid rgba(59, 130, 246, 0.2)' }}>
                      <button className="flex items-center gap-2 transition-colors px-3 py-2 rounded-lg" style={{ color: '#f87171' }}>
                        <span className="text-xl">❤️</span>
                        <span className="font-bold">{post.likes}</span>
                      </button>
                      <button className="flex items-center gap-2 transition-colors px-3 py-2 rounded-lg" style={{ color: '#60a5fa' }}>
                        <span className="text-xl">💬</span>
                        <span className="font-bold">Reply</span>
                      </button>
                      <button className="flex items-center gap-2 transition-colors px-3 py-2 rounded-lg" style={{ color: '#fbbf24' }}>
                        <span className="text-xl">🔖</span>
                        <span className="font-bold">Save</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="desktop-stat-card" style={{ background: 'rgba(34, 211, 238, 0.1)', border: '1px solid rgba(34, 211, 238, 0.2)' }}>
              <div className="w-16 h-16 rounded-2xl flex items-center justify-center mb-4" style={{ background: 'rgba(34, 211, 238, 0.2)' }}>
                <span className="text-3xl">👥</span>
              </div>
              <h3 className="font-bold text-lg mb-2" style={{ color: '#ffffff' }}>🌟 You're Not Alone! 💚</h3>
              <p className="text-sm mb-4" style={{ color: '#bfdbfe' }}>
                Connect with 10 million caregivers who understand exactly what you're going through! 🤗
              </p>
              <button
                onClick={() => setShowComposer(true)}
                className="w-full btn-primary"
              >
                ✍️ Share Your Story
              </button>
            </div>

            <div className="desktop-stat-card">
              <h3 className="font-bold mb-4 flex items-center gap-2" style={{ color: '#ffffff' }}>
                📋 Community Guidelines 🤝
              </h3>
              <ul className="space-y-3 text-sm">
                <li className="flex items-start gap-2" style={{ color: '#e0f2fe' }}>
                  <span style={{ color: '#22d3ee' }}>✅</span>
                  <span>Be supportive & kind 💚</span>
                </li>
                <li className="flex items-start gap-2" style={{ color: '#e0f2fe' }}>
                  <span style={{ color: '#22d3ee' }}>✅</span>
                  <span>Share experiences, not medical advice 🏥</span>
                </li>
                <li className="flex items-start gap-2" style={{ color: '#e0f2fe' }}>
                  <span style={{ color: '#22d3ee' }}>✅</span>
                  <span>Respect privacy & anonymity 🤫</span>
                </li>
                <li className="flex items-start gap-2" style={{ color: '#e0f2fe' }}>
                  <span style={{ color: '#22d3ee' }}>✅</span>
                  <span>All posts are clinician-reviewed 👨‍⚕️</span>
                </li>
              </ul>
            </div>

            <div className="desktop-stat-card" style={{ background: 'rgba(251, 191, 36, 0.1)', border: '1px solid rgba(251, 191, 36, 0.2)' }}>
              <h3 className="font-bold mb-3 flex items-center gap-2" style={{ color: '#fbbf24' }}>
                ❓ Have a Question? 🤔
              </h3>
              <p className="text-sm mb-4" style={{ color: '#bfdbfe' }}>
                Need clinical advice? Ask our team of doctors! 👨‍⚕️👩‍⚕️
              </p>
              <button className="w-full" style={{ background: 'rgba(251, 191, 36, 0.2)', color: '#fbbf24', border: '1px solid rgba(251, 191, 36, 0.3)', padding: '14px 28px', borderRadius: '14px', fontWeight: '600' }}>
                🩺 Ask a Clinician
              </button>
            </div>

            <div className="desktop-stat-card">
              <h3 className="font-bold mb-4 flex items-center gap-2" style={{ color: '#ffffff' }}>
                📊 Quick Stats 📈
              </h3>
              <div className="space-y-4">
                <div className="flex justify-between items-center p-3 rounded-lg" style={{ background: 'rgba(59, 130, 246, 0.1)' }}>
                  <span style={{ color: '#e0f2fe' }}>👥 Members</span>
                  <span className="font-bold text-xl" style={{ color: '#3b82f6' }}>10M+</span>
                </div>
                <div className="flex justify-between items-center p-3 rounded-lg" style={{ background: 'rgba(34, 211, 238, 0.1)' }}>
                  <span style={{ color: '#e0f2fe' }}>📝 Posts Today</span>
                  <span className="font-bold text-xl" style={{ color: '#22d3ee' }}>1,247</span>
                </div>
                <div className="flex justify-between items-center p-3 rounded-lg" style={{ background: 'rgba(251, 191, 36, 0.1)' }}>
                  <span style={{ color: '#e0f2fe' }}>🟢 Active Now</span>
                  <span className="font-bold text-xl" style={{ color: '#fbbf24' }}>3,891</span>
                </div>
              </div>
            </div>

            <div className="desktop-stat-card" style={{ background: 'rgba(248, 113, 113, 0.1)', border: '1px solid rgba(248, 113, 113, 0.2)' }}>
              <h3 className="font-bold mb-3 flex items-center gap-2" style={{ color: '#f87171' }}>
                🆘 Crisis Support 🚨
              </h3>
              <p className="text-sm mb-4" style={{ color: '#fca5a5' }}>
                If you're feeling overwhelmed, help is available! 💚
              </p>
              <div className="space-y-2">
                <a href="tel:9152987821" className="block text-center py-3 rounded-lg font-bold" style={{ background: 'rgba(248, 113, 113, 0.2)', color: '#f87171', border: '1px solid rgba(248, 113, 113, 0.3)' }}>
                  📞 iCall: 9152987821
                </a>
                <a href="tel:9820466726" className="block text-center py-3 rounded-lg font-bold" style={{ background: 'rgba(248, 113, 113, 0.2)', color: '#f87171', border: '1px solid rgba(248, 113, 113, 0.3)' }}>
                  📞 Vandrevala: 9820466726
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </DesktopLayout>
  )
}