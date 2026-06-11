import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { api, getUser } from '../api'
import Navbar from '../components/Navbar'

const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']

function Schedule() {
  const navigate = useNavigate()
  const user = getUser()

  const [items, setItems] = useState([])
  const [courses, setCourses] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const [showForm, setShowForm] = useState(false)
  const [editingId, setEditingId] = useState(null)
  const [form, setForm] = useState({
    courseId: '', dayOfWeek: 'Monday', startTime: '10:00', endTime: '11:00', room: ''
  })

  useEffect(() => {
    if (!user) navigate('/login')
  }, [user, navigate])

  useEffect(() => {
    if (user) loadAll()
  }, [])

  async function loadAll() {
    setLoading(true)
    setError('')
    try {
      const [s, c] = await Promise.all([api('/schedule'), api('/courses')])
      setItems(s)
      setCourses(c)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  function openAddForm() {
    setEditingId(null)
    setForm({
      courseId: courses[0]?.id || '',
      dayOfWeek: 'Monday', startTime: '10:00', endTime: '11:00', room: ''
    })
    setShowForm(true)
  }

  function openEditForm(s) {
    setEditingId(s.id)
    setForm({
      courseId: s.courseId,
      dayOfWeek: s.dayOfWeek,
      startTime: s.startTime.slice(0, 5),
      endTime: s.endTime.slice(0, 5),
      room: s.room || ''
    })
    setShowForm(true)
  }

  async function handleSave(e) {
    e.preventDefault()
    setError('')
    try {
      const body = {
        courseId: parseInt(form.courseId),
        dayOfWeek: form.dayOfWeek,
        startTime: form.startTime + ':00',
        endTime: form.endTime + ':00',
        room: form.room || null,
      }
      if (editingId) {
        await api(`/schedule/${editingId}`, { method: 'PUT', body })
      } else {
        await api('/schedule', { method: 'POST', body })
      }
      setShowForm(false)
      loadAll()
    } catch (err) {
      setError(err.message)
    }
  }

  async function handleDelete(id) {
    if (!confirm('Delete this schedule entry?')) return
    try {
      await api(`/schedule/${id}`, { method: 'DELETE' })
      loadAll()
    } catch (err) {
      setError(err.message)
    }
  }

  const courseName = (id) => courses.find(c => c.id === id)?.code || '—'

  if (!user) return null

  return (
    <>
      <Navbar />
      <div className="container">
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h1>📅 Schedule</h1>
          <button className="btn btn-primary" onClick={openAddForm} disabled={courses.length === 0}>
            + Add Class Time
          </button>
        </div>

        {error && <div className="alert alert-danger">{error}</div>}

        {courses.length === 0 && (
          <div className="alert alert-warning">
            You need to <a href="/courses">create a course</a> first.
          </div>
        )}

        {loading ? (
          <p>Loading...</p>
        ) : items.length === 0 ? (
          <div className="alert alert-info">No class times scheduled yet.</div>
        ) : (
          <div className="table-responsive">
            <table className="table table-striped table-hover">
              <thead className="table-dark">
                <tr>
                  <th>Course</th>
                  <th>Day</th>
                  <th>Start</th>
                  <th>End</th>
                  <th>Room</th>
                  <th style={{ width: '160px' }}>Actions</th>
                </tr>
              </thead>
              <tbody>
               {[...items].sort((a, b) => {
                    const dayDiff = DAYS.indexOf(a.dayOfWeek) - DAYS.indexOf(b.dayOfWeek)
                    if (dayDiff !== 0) return dayDiff
                    return a.startTime.localeCompare(b.startTime)
                    }).map(s => (
                  <tr key={s.id}>
                    <td><strong>{courseName(s.courseId)}</strong></td>
                    <td>{s.dayOfWeek}</td>
                    <td>{s.startTime.slice(0, 5)}</td>
                    <td>{s.endTime.slice(0, 5)}</td>
                    <td>{s.room || '—'}</td>
                    <td>
                      <button className="btn btn-sm btn-outline-primary me-2" onClick={() => openEditForm(s)}>Edit</button>
                      <button className="btn btn-sm btn-outline-danger" onClick={() => handleDelete(s.id)}>Delete</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {showForm && (
          <div className="modal d-block" style={{ background: 'rgba(0,0,0,0.5)' }}>
            <div className="modal-dialog">
              <div className="modal-content">
                <form onSubmit={handleSave}>
                  <div className="modal-header">
                    <h5 className="modal-title">{editingId ? 'Edit Class Time' : 'Add Class Time'}</h5>
                    <button type="button" className="btn-close" onClick={() => setShowForm(false)}></button>
                  </div>
                  <div className="modal-body">
                    <div className="mb-3">
                      <label className="form-label">Course *</label>
                      <select className="form-select" value={form.courseId} onChange={e => setForm({...form, courseId: e.target.value})} required>
                        {courses.map(c => <option key={c.id} value={c.id}>{c.code} — {c.name}</option>)}
                      </select>
                    </div>
                    <div className="mb-3">
                      <label className="form-label">Day of Week *</label>
                      <select className="form-select" value={form.dayOfWeek} onChange={e => setForm({...form, dayOfWeek: e.target.value})}>
                        {DAYS.map(d => <option key={d}>{d}</option>)}
                      </select>
                    </div>
                    <div className="row">
                      <div className="col mb-3">
                        <label className="form-label">Start Time *</label>
                        <input type="time" className="form-control" value={form.startTime} onChange={e => setForm({...form, startTime: e.target.value})} required />
                      </div>
                      <div className="col mb-3">
                        <label className="form-label">End Time *</label>
                        <input type="time" className="form-control" value={form.endTime} onChange={e => setForm({...form, endTime: e.target.value})} required />
                      </div>
                    </div>
                    <div className="mb-3">
                      <label className="form-label">Room</label>
                      <input type="text" className="form-control" value={form.room} onChange={e => setForm({...form, room: e.target.value})} placeholder="B-101" />
                    </div>
                  </div>
                  <div className="modal-footer">
                    <button type="button" className="btn btn-secondary" onClick={() => setShowForm(false)}>Cancel</button>
                    <button type="submit" className="btn btn-primary">{editingId ? 'Update' : 'Create'}</button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  )
}

export default Schedule