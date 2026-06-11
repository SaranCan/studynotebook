import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { api, getUser } from '../api'
import Navbar from '../components/Navbar'

function Assignments() {
  const navigate = useNavigate()
  const user = getUser()

  const [assignments, setAssignments] = useState([])
  const [courses, setCourses] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const [showForm, setShowForm] = useState(false)
  const [editingId, setEditingId] = useState(null)
  const [form, setForm] = useState({
    courseId: '', title: '', description: '', dueDate: '', status: 'Todo', grade: ''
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
      const [a, c] = await Promise.all([api('/assignments'), api('/courses')])
      setAssignments(a)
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
      title: '', description: '', dueDate: '', status: 'Todo', grade: ''
    })
    setShowForm(true)
  }

  function openEditForm(a) {
    setEditingId(a.id)
    setForm({
      courseId: a.courseId,
      title: a.title,
      description: a.description || '',
      dueDate: a.dueDate ? a.dueDate.slice(0, 10) : '',
      status: a.status,
      grade: a.grade ?? ''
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
        description: form.description || null,
        dueDate: form.dueDate || null,
        status: form.status,
        grade: form.grade ? parseFloat(form.grade) : null,
      }
      if (editingId) {
        await api(`/assignments/${editingId}`, { method: 'PUT', body })
      } else {
        await api('/assignments', { method: 'POST', body })
      }
      setShowForm(false)
      loadAll()
    } catch (err) {
      setError(err.message)
    }
  }

  async function handleDelete(id) {
    if (!confirm('Delete this assignment?')) return
    try {
      await api(`/assignments/${id}`, { method: 'DELETE' })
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
          <h1>📝 Assignments</h1>
          <button className="btn btn-primary" onClick={openAddForm} disabled={courses.length === 0}>
            + Add Assignment
          </button>
        </div>

        {error && <div className="alert alert-danger">{error}</div>}

        {courses.length === 0 && (
          <div className="alert alert-warning">
            You need to <a href="/courses">create a course</a> before adding assignments.
          </div>
        )}

        {loading ? (
          <p>Loading...</p>
        ) : assignments.length === 0 ? (
          <div className="alert alert-info">No assignments yet.</div>
        ) : (
          <div className="table-responsive">
            <table className="table table-striped table-hover">
              <thead className="table-dark">
                <tr>
                  <th>Course</th>
                  <th>Title</th>
                  <th>Due Date</th>
                  <th>Status</th>
                  <th>Grade</th>
                  <th style={{ width: '160px' }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {assignments.map(a => (
                  <tr key={a.id}>
                    <td><strong>{courseName(a.courseId)}</strong></td>
                    <td>{a.title}</td>
                    <td>{a.dueDate ? a.dueDate.slice(0, 10) : '—'}</td>
                    <td>
                      <span className={`badge ${a.status === 'Done' ? 'bg-success' : a.status === 'Doing' ? 'bg-warning' : 'bg-secondary'}`}>
                        {a.status}
                      </span>
                    </td>
                    <td>{a.grade ?? '—'}</td>
                    <td>
                      <button className="btn btn-sm btn-outline-primary me-2" onClick={() => openEditForm(a)}>Edit</button>
                      <button className="btn btn-sm btn-outline-danger" onClick={() => handleDelete(a.id)}>Delete</button>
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
                    <h5 className="modal-title">{editingId ? 'Edit Assignment' : 'Add Assignment'}</h5>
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
                      <label className="form-label">Description</label>
                      <textarea className="form-control" rows="2" value={form.description} onChange={e => setForm({...form, description: e.target.value})}></textarea>
                    </div>
                    <div className="row">
                      <div className="col mb-3">
                        <label className="form-label">Due Date</label>
                        <input type="date" className="form-control" value={form.dueDate} onChange={e => setForm({...form, dueDate: e.target.value})} />
                      </div>
                      <div className="col mb-3">
                        <label className="form-label">Status</label>
                        <select className="form-select" value={form.status} onChange={e => setForm({...form, status: e.target.value})}>
                          <option value="Todo">Todo</option>
                          <option value="Doing">Doing</option>
                          <option value="Done">Done</option>
                        </select>
                      </div>
                      <div className="col mb-3">
                        <label className="form-label">Grade</label>
                        <input type="number" step="0.5" className="form-control" value={form.grade} onChange={e => setForm({...form, grade: e.target.value})} />
                      </div>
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

export default Assignments