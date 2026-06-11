import { Routes, Route, Navigate } from 'react-router-dom'
import Login from './pages/Login'
import Register from './pages/Register'
import Home from './pages/Home'
import Courses from './pages/Courses'
import Assignments from './pages/Assignments'
import Schedule from './pages/Schedule'
import Resources from './pages/Resources'
import Announcements from './pages/Announcements'

function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/login" />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/home" element={<Home />} />
      <Route path="/courses" element={<Courses />} />
      <Route path="/assignments" element={<Assignments />} />
      <Route path="/schedule" element={<Schedule />} />
      <Route path="/resources" element={<Resources />} />
      <Route path="/announcements" element={<Announcements />} />
    </Routes>
  )
}

export default App
