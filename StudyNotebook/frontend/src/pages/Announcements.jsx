import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { api, getUser } from '../api'
import Navbar from '../components/Navbar'

function Announcements() {
  const navigate = useNavigate()
  const user = getUser()

  const [items, setItems] = useState([])
  const [courses, setCourses] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const [showForm, setShowForm] = useState(false)
  const [editingId, setEditingId] = useState(null)
  const [form, setForm] = useState({
    courseId: '', title: '', body: '', pinned: false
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
      const [a, c] = await Promise.all([api('/announcements'), api('/courses')])
      setItems(a)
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
      title: '', body: '', pinned: false
    })
    setShowForm(true)
  }

  function openEditForm(a) {
    setEditingId(a.id)
    setForm({
      courseId: a.courseId,
      title: a.title,
      body: a.body || '',
      pinned: a.pinned
    })
    setShowForm(true)
  }

  async function handleSave(e) {
    e.preventDefault()
    setError('')
    try {
      const body = {
        courseId: parseInt(form.courseId),
        title: form.title,
        body: form.body || null,
        pinned: form.pinned,
      }
      if (editingId) {
        await api(`/announcements/${editingId}`, { method: 'PUT', body })
      } else {
        await api('/announcements', { method: 'POST', body })
      }
      setShowForm(false)
      loadAll()
    } catch (err) {
      setError(err.message)
    }
  }

  async function handleDelete(id) {
    if (!confirm('Delete this announcement?')) return
    try {
      await api(`/announcements/${id}`, { method: 'DELETE' })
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
          <h1>📢 Announcements</h1>
          <button className="btn btn-primary" onClick={openAddForm} disabled={courses.length === 0}>
            + Add Announcement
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
          <div className="alert alert-info">No announcements yet.</div>
        ) : (
          <div className="row g-3">
            {items.map(a => (
              <div className="col-md-6" key={a.id}>
                <div className={`card h-100 ${a.pinned ? 'border-warning' : ''}`}>
                  <div className="card-body">
                    <div className="d-flex justify-content-between align-items-start mb-2">
                      <h5 className="card-title mb-0">
                        {a.pinned && '📌 '}{a.title}
                      </h5>
                      <span className="badge bg-secondary">{courseName(a.courseId)}</span>
                    </div>
                    {a.body && <p className="card-text">{a.body}</p>}
                    <small className="text-muted">{new Date(a.createdAt).toLocaleDateString()}</small>
                    <div className="mt-3">
                      <button className="btn btn-sm btn-outline-primary me-2" onClick={() => openEditForm(a)}>Edit</button>
                      <button className="btn btn-sm btn-outline-danger" onClick={() => handleDelete(a.id)}>Delete</button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {showForm && (
          <div className="modal d-block" style={{ background: 'rgba(0,0,0,0.5)' }}>
            <div className="modal-dialog">
              <div className="modal-content">
                <form onSubmit={handleSave}>
                  <div className="modal-header">
                    <h5 className="modal-title">{editingId ? 'Edit Announcement' : 'Add Announcement'}</h5>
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
                      <label className="form-label">Title *</label>
                      <input type="text" className="form-control" value={form.title} onChange={e => setForm({...form, title: e.target.value})} required />
                    </div>
                    <div className="mb-3">
                      <label className="form-label">Body</label>
                      <textarea className="form-control" rows="4" value={form.body} onChange={e => setForm({...form, body: e.target.value})}></textarea>
                    </div>
                    <div className="mb-3 form-check">
                      <input type="checkbox" className="form-check-input" id="pinned" checked={form.pinned} onChange={e => setForm({...form, pinned: e.target.checked})} />
                      <label className="form-check-label" htmlFor="pinned">📌 Pin this announcement</label>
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

export default Announcements