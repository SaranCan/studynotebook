const API_BASE = 'http://localhost:5031/api'

function getUserId() {
  return localStorage.getItem('userId')
}

function getUser() {
  const raw = localStorage.getItem('user')
  return raw ? JSON.parse(raw) : null
}

export async function api(path, options = {}) {
  const headers = {
    'Content-Type': 'application/json',
    ...options.headers,
  }
  const userId = getUserId()
  if (userId) headers['X-User-Id'] = userId

  const res = await fetch(`${API_BASE}${path}`, {
    ...options,
    headers,
    body: options.body ? JSON.stringify(options.body) : undefined,
  })

  if (!res.ok) {
    let error = `HTTP ${res.status}`
    try {
      const data = await res.json()
      error = data.error || error
    } catch {}
    throw new Error(error)
  }

  if (res.status === 204) return null
  return res.json()
}

export { getUser, getUserId }