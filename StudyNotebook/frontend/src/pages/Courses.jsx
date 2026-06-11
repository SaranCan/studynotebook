import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { api, getUser } from '../api'
import Navbar from '../components/Navbar'

function Courses() {
  const navigate = useNavigate()
  const user = getUser()

  const [courses, setCourses] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  // Form state for adding/editing
  const [showForm, setShowForm] = useState(false)
  const [editingId, setEditingId] = useState(null)
  const [form, setForm] = useState({
    code: '', name: '', instructor: '', credits: '', semester: ''
  })

  // Redirect if not logged in
  useEffect(() => {
    if (!user) navigate('/login')
  }, [user, navigate])

  // Load courses on page load
  useEffect(() => {
    if (user) loadCourses()
  }, [])

  async function loadCourses() {
    setLoading(true)
    setError('')
    try {
      const data = await api('/courses')
      setCourses(data)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  function openAddForm() {
    setEditingId(null)
    setForm({ code: '', name: '', instructor: '', credits: '', semester: '' })
    setShowForm(true)
  }

  function openEditForm(course) {
    setEditingId(course.id)
    setForm({
      code: course.code,
      name: course.name,
      instructor: course.instructor || '',
      credits: course.credits || '',
      semester: course.semester || ''
    })
    setShowForm(true)
  }

  async function handleSave(e) {
    e.preventDefault()
    setError('')
    try {
      const body = {
        code: form.code,
        name: form.name,
        instructor: form.instructor || null,
        credits: form.credits ? parseInt(form.credits) : null,
        semester: form.semester || null,
      }
      if (editingId) {
        await api(`/courses/${editingId}`, { method: 'PUT', body })
      } else {
        await api('/courses', { method: 'POST', body })
      }
      setShowForm(false)
      loadCourses()
    } catch (err) {
      setError(err.message)
    }
  }

  async function handleDelete(id) {
    if (!confirm('Delete this course? All assignments, schedules, resources, and announcements attached to it will also be deleted.')) return
    try {
      await api(`/courses/${id}`, { method: 'DELETE' })
      loadCourses()
    } catch (err) {
      setError(err.message)
    }
  }

  if (!user) return null

  return (
    <>
      <Navbar />
      <div className="container">
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h1>📚 Courses</h1>
          <button className="btn btn-primary" onClick={openAddForm}>
            + Add Course
          </button>
        </div>

        {error && <div className="alert alert-danger">{error}</div>}

        {loading ? (
          <p>Loading...</p>
        ) : courses.length === 0 ? (
          <div className="alert alert-info">
            No courses yet. Click <b>"+ Add Course"</b> to create your first one.
          </div>
        ) : (
          <div className="table-responsive">
            <table className="table table-striped table-hover">
              <thead className="table-dark">
                <tr>
                  <th>Code</th>
                  <th>Name</th>
                  <th>Instructor</th>
                  <th>Credits</th>
                  <th>Semester</th>
                  <th style={{ width: '160px' }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {courses.map(c => (
                  <tr key={c.id}>
                    <td><strong>{c.code}</strong></td>
                    <td>{c.name}</td>
                    <td>{c.instructor || '—'}</td>
                    <td>{c.credits || '—'}</td>
                    <td>{c.semester || '—'}</td>
                    <td>
                      <button
                        className="btn btn-sm btn-outline-primary me-2"
                        onClick={() => openEditForm(c)}
                      >
                        Edit
                      </button>
                      <button
                        className="btn btn-sm btn-outline-danger"
                        onClick={() => handleDelete(c.id)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Add/Edit Form Modal */}
        {showForm && (
          <div className="modal d-block" style={{ background: 'rgba(0,0,0,0.5)' }}>
            <div className="modal-dialog">
              <div className="modal-content">
                <form onSubmit={handleSave}>
                  <div className="modal-header">
                    <h5 className="modal-title">
                      {editingId ? 'Edit Course' : 'Add Course'}
                    </h5>
                    <button type="button" className="btn-close" onClick={() => setShowForm(false)}></button>
                  </div>
                  <div className="modal-body">
                    <div className="mb-3">
                      <label className="form-label">Code *</label>
                      <input
                        type="text"
                        className="form-control"
                        value={form.code}
                        onChange={e => setForm({ ...form, code: e.target.value })}
                        required
                      />
                    </div>
                    <div className="mb-3">
                      <label className="form-label">Name *</label>
                      <input
                        type="text"
                        className="form-control"
                        value={form.name}
                        onChange={e => setForm({ ...form, name: e.target.value })}
                        required
                      />
                    </div>
                    <div className="mb-3">
                      <label className="form-label">Instructor</label>
                      <input
                        type="text"
                        className="form-control"
                        value={form.instructor}
                        onChange={e => setForm({ ...form, instructor: e.target.value })}
                      />
                    </div>
                    <div className="row">
                      <div className="col mb-3">
                        <label className="form-label">Credits</label>
                        <input
                          type="number"
                          className="form-control"
                          value={form.credits}
                          onChange={e => setForm({ ...form, credits: e.target.value })}
                          min="1"
                          max="10"
                        />
                      </div>
                      <div className="col mb-3">
                        <label className="form-label">Semester</label>
                        <input
                          type="text"
                          className="form-control"
                          value={form.semester}
                          onChange={e => setForm({ ...form, semester: e.target.value })}
                          placeholder="2026 Spring"
                        />
                      </div>
                    </div>
                  </div>
                  <div className="modal-footer">
                    <button type="button" className="btn btn-secondary" onClick={() => setShowForm(false)}>
                      Cancel
                    </button>
                    <button type="submit" className="btn btn-primary">
                      {editingId ? 'Update' : 'Create'}
                    </button>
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

export default Courses