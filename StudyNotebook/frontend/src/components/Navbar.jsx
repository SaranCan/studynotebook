import { NavLink, useNavigate } from 'react-router-dom'
import { getUser } from '../api'

function Navbar() {
  const navigate = useNavigate()
  const user = getUser()

  function handleLogout() {
    localStorage.removeItem('userId')
    localStorage.removeItem('user')
    navigate('/login')
  }

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark mb-4">
      <div className="container">
        <NavLink className="navbar-brand" to="/home">
          📓 StudyNotebook
        </NavLink>
        <div className="navbar-nav me-auto">
          <NavLink className="nav-link" to="/home">Home</NavLink>
          <NavLink className="nav-link" to="/courses">Courses</NavLink>
          <NavLink className="nav-link" to="/assignments">Assignments</NavLink>
          <NavLink className="nav-link" to="/schedule">Schedule</NavLink>
          <NavLink className="nav-link" to="/resources">Resources</NavLink>
          <NavLink className="nav-link" to="/announcements">Announcements</NavLink>
        </div>
        <span className="navbar-text me-3 text-light">
          👤 {user?.username || 'Guest'}
        </span>
        <button className="btn btn-outline-light btn-sm" onClick={handleLogout}>
          Logout
        </button>
      </div>
    </nav>
  )
}

export default Navbar