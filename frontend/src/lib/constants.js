import {
  Activity,
  BookOpen,
  Code2,
  GraduationCap,
  LayoutDashboard,
  MessageSquareQuote,
  Settings,
} from 'lucide-react'

export const NAV_ITEMS = [
  { to: '/', id: 'dashboard', icon: LayoutDashboard },
  { to: '/dsa-shelf', id: 'dsaShelf', icon: BookOpen },
  { to: '/algorithm-visualizer', id: 'algorithmVisualizer', icon: Activity },
  { to: '/coding-practice', id: 'codingPractice', icon: Code2 },
  { to: '/interview-shelf', id: 'interviewShelf', icon: MessageSquareQuote },
  { to: '/learning-desk', id: 'learningDesk', icon: GraduationCap },
  { to: '/settings', id: 'settings', icon: Settings },
]

export const LANGUAGE_OPTIONS = [
  { value: 'en', label: 'English' },
  { value: 'hi', label: 'हिन्दी' },
  { value: 'hinglish', label: 'Hinglish' },
]

export const THEME_STORAGE_KEY = 'codementor-theme'
export const LANGUAGE_STORAGE_KEY = 'codementor-language'
export const DSA_PROGRESS_STORAGE_KEY = 'codementor-dsa-progress'
export const CODING_PROGRESS_STORAGE_KEY = 'codementor-coding-practice'
export const INTERVIEW_PROGRESS_STORAGE_KEY = 'codementor-interview-progress'
export const LEARNING_DESK_PROGRESS_STORAGE_KEY = 'codementor-learning-desk-progress'
