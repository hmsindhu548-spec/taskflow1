import { Navigate, Route, Routes } from 'react-router-dom'
import './App.css'
import AppLayout from './components/AppLayout.jsx'
import TaskProvider from './context/TaskProvider.jsx'
import AuthProvider from './context/AuthProvider.jsx'
import useAuth from './context/useAuth.js'
import AddTaskPage from './pages/AddTaskPage.jsx'
import DashboardPage from './pages/DashboardPage.jsx'
import EditTaskPage from './pages/EditTaskPage.jsx'
import LandingPage from './pages/LandingPage.jsx'
import LoginPage from './pages/LoginPage.jsx'
import ProfilePage from './pages/ProfilePage.jsx'
import RegisterPage from './pages/RegisterPage.jsx'
import TasksPage from './pages/TasksPage.jsx'

function App() {
  return (
    <AuthProvider>
      <AppRoutes />
    </AuthProvider>
  )
}

function ProtectedLayout() {
  const { user } = useAuth()
  return user
    ? <TaskProvider><AppLayout /></TaskProvider>
    : <Navigate to="/login" replace />
}

function AppRoutes() {
  const { user, loading } = useAuth()

  if (loading) return <div className="auth-page"><div className="empty-state">Loading workspace...</div></div>

  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/login" element={user ? <Navigate to="/dashboard" replace /> : <LoginPage />} />
      <Route path="/register" element={user ? <Navigate to="/dashboard" replace /> : <RegisterPage />} />
      <Route element={<ProtectedLayout />}>
        <Route path="/dashboard" element={<DashboardPage />} />
        <Route path="/tasks" element={<TasksPage />} />
        <Route path="/tasks/new" element={<AddTaskPage />} />
        <Route path="/tasks/:taskId/edit" element={<EditTaskPage />} />
        <Route path="/profile" element={<ProfilePage />} />
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}

export default App
