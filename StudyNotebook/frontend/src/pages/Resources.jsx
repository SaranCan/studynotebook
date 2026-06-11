import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { api, getUser } from '../api'
import Navbar from '../components/Navbar'

const TYPES = ['Link', 'PDF', 'Video', 'Book', 'Other']

function Resources() {
  const navigate = useNavigate()
  const user = getUser()

  const [items, setItems] = useState([])
  const [courses, setCourses] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const [showForm, setShowForm] = useState(false)
  const [editingId, setEditingId] = useState(null)
  const [form, setForm] = useState({
    courseId: '', title: '', type: 'Link', url: '', notes: ''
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
      const [r, c] = await Promise.all([api('/resources'), api('/courses')])
      setItems(r)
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
      title: '', type: 'Link', url: '', notes: ''
    })
    setShowForm(true)
  }

  function openEditForm(r) {
    setEditingId(r.id)
    setForm({
      courseId: r.courseId,
      title: r.title,
      type: r.type || 'Link',
      url: r.url || '',
      notes: r.notes || ''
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
        type: form.type || null,
        url: form.url || null,
        notes: form.notes || null,
      }
      if (editingId) {
        await api(`/resources/${editingId}`, { method: 'PUT', body })
      } else {
        await api('/resources', { method: 'POST', body })
      }
      setShowForm(false)
      loadAll()
    } catch (err) {
      setError(err.message)
    }
  }

  async function handleDelete(id) {
    if (!confirm('Delete this resource?')) return
    try {
      await api(`/resources/${id}`, { method: 'DELETE' })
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
          <h1>🔗 Resources</h1>
          <button className="btn btn-primary" onClick={openAddForm} disabled={courses.length === 0}>
            + Add Resource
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
          <div className="alert alert-info">No resources yet.</div>
        ) : (
          <div className="table-responsive">
            <table className="table table-striped table-hover">
              <thead className="table-dark">
                <tr>
                  <th>Course</th>
                  <th>Title</th>
                  <th>Type</th>
                  <th>Link / Location</th>
                  <th>Notes</th>
                  <th style={{ width: '160px' }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {items.map(r => (
                  <tr key={r.id}>
                    <td><strong>{courseName(r.courseId)}</strong></td>
                    <td>{r.title}</td>
                    <td>{r.type || '—'}</td>
                    <td>
                      {r.url ? (
                        r.url.startsWith('http')
                          ? <a href={r.url} target="_blank" rel="noopener">Open ↗</a>
                          : r.url
                      ) : '—'}
                    </td>
                    <td>{r.notes || '—'}</td>
                    <td>
                      <button className="btn btn-sm btn-outline-primary me-2" onClick={() => openEditForm(r)}>Edit</button>
                      <button className="btn btn-sm btn-outline-danger" onClick={() => handleDelete(r.id)}>Delete</button>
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
                    <h5 className="modal-title">{editingId ? 'Edit Resource' : 'Add Resource'}</h5>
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
                      <label className="form-label">Type</label>
                      <select className="form-select" value={form.type} onChange={e => setForm({...form, type: e.target.value})}>
                        {TYPES.map(t => <option key={t}>{t}</option>)}
                      </select>
                    </div>
                    <div className="mb-3">
                      <label className="form-label">URL or Location</label>
                      <input type="text" className="form-control" value={form.url} onChange={e => setForm({...form, url: e.target.value})} placeholder="https://... or 'Bookshelf, 2nd shelf'" />
                    </div>
                    <div className="mb-3">
                      <label className="form-label">Notes</label>
                      <textarea className="form-control" rows="2" value={form.notes} onChange={e => setForm({...form, notes: e.target.value})}></textarea>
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

export default Resources