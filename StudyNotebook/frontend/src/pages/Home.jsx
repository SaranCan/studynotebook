import { useNavigate } from 'react-router-dom'
import { useEffect } from 'react'
import { getUser } from '../api'
import Navbar from '../components/Navbar'

function Home() {
  const navigate = useNavigate()
  const user = getUser()

  useEffect(() => {
    if (!user) navigate('/login')
  }, [user, navigate])

  if (!user) return null

  return (
    <>
      <Navbar />
      <div className="container">
        <h1 className="mb-4">Welcome back, {user.username}! 👋</h1>
        <p className="lead">This is your personal study notebook.</p>

        <div className="row g-3 mt-3">
          <div className="col-md-4">
            <div className="card">
              <div className="card-body">
                <h5 className="card-title">📚 Courses</h5>
                <p className="card-text">Manage your courses</p>
                <a href="/courses" className="btn btn-primary btn-sm">Go to Courses</a>
              </div>
            </div>
          </div>
          <div className="col-md-4">
            <div className="card">
              <div className="card-body">
                <h5 className="card-title">📝 Assignments</h5>
                <p className="card-text">Track your assignments</p>
                <a href="/assignments" className="btn btn-primary btn-sm">Go to Assignments</a>
              </div>
            </div>
          </div>
          <div className="col-md-4">
            <div className="card">
              <div className="card-body">
                <h5 className="card-title">📅 Schedule</h5>
                <p className="card-text">See your weekly schedule</p>
                <a href="/schedule" className="btn btn-primary btn-sm">Go to Schedule</a>
              </div>
            </div>
          </div>
          <div className="col-md-4">
            <div className="card">
              <div className="card-body">
                <h5 className="card-title">🔗 Resources</h5>
                <p className="card-text">Your study materials</p>
                <a href="/resources" className="btn btn-primary btn-sm">Go to Resources</a>
              </div>
            </div>
          </div>
          <div className="col-md-4">
            <div className="card">
              <div className="card-body">
                <h5 className="card-title">📢 Announcements</h5>
                <p className="card-text">Your personal notes</p>
                <a href="/announcements" className="btn btn-primary btn-sm">Go to Announcements</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default Home