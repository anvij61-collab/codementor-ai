
import { useEffect, useState } from 'react'
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import AppLayout from './components/layout/AppLayout'
import { LanguageProvider } from './context/LanguageContext'
import { ThemeProvider } from './context/ThemeContext'
import AlgorithmVisualizerPage from './pages/AlgorithmVisualizerPage'
import CodingPracticePage from './pages/CodingPracticePage'
import DashboardPage from './pages/DashboardPage'
import DsaShelfPage from './pages/DsaShelfPage'
import InterviewShelfPage from './pages/InterviewShelfPage'
import LearningDeskPage from './pages/LearningDeskPage'
import SettingsPage from './pages/SettingsPage'
import { syncProgressOnStartup } from './lib/progressSync'

function AppRoutes() {
  const [progressReady, setProgressReady] = useState(false)

  useEffect(() => {
    let active = true

    syncProgressOnStartup().finally(() => {
      if (active) setProgressReady(true)
    })

    return () => {
      active = false
    }
  }, [])

  if (!progressReady) {
    return <div className="p-8 text-center">Loading your saved progress...</div>
  }

  return (
    <BrowserRouter>
      <Routes>
        <Route element={<AppLayout />}>
          <Route path="/" element={<DashboardPage />} />
          <Route path="/dsa-shelf" element={<DsaShelfPage />} />
          <Route path="/dsa-shelf/:topicId" element={<DsaShelfPage />} />
          <Route path="/algorithm-visualizer" element={<AlgorithmVisualizerPage />} />
          <Route path="/coding-practice" element={<CodingPracticePage />} />
          <Route path="/coding-practice/:questionId" element={<CodingPracticePage />} />
          <Route path="/interview-shelf" element={<InterviewShelfPage />} />
          <Route path="/interview-shelf/:questionId" element={<InterviewShelfPage />} />
          <Route path="/learning-desk" element={<LearningDeskPage />} />
          <Route path="/learning-desk/:pathId" element={<LearningDeskPage />} />
          <Route path="/settings" element={<SettingsPage />} />
        </Route>
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  )
}

export default function App() {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <AppRoutes />
      </LanguageProvider>
    </ThemeProvider>
  )
}
