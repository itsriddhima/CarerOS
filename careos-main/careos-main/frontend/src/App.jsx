import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Welcome from './pages/Welcome'
import Register from './pages/Register'
import Dashboard from './pages/Dashboard'
import Checklist from './pages/Checklist'
import BurnoutSurvey from './pages/BurnoutSurvey'
import Community from './pages/Community'
import ReportSymptom from './pages/ReportSymptom'

const API_BASE = '/api'

export { API_BASE }

export default function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-gradient-to-br from-primary-50 to-blue-50">
        <Routes>
          <Route path="/" element={<Welcome />} />
          <Route path="/register" element={<Register />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/checklist" element={<Checklist />} />
          <Route path="/burnout" element={<BurnoutSurvey />} />
          <Route path="/community" element={<Community />} />
          <Route path="/report-symptom" element={<ReportSymptom />} />
        </Routes>
      </div>
    </BrowserRouter>
  )
}