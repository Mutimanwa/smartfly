const API_BASE = import.meta.env.VITE_API_BASE || '/api'

function getToken() {
  try {
    return localStorage.getItem('token')
  } catch {
    return null
  }
}

async function request(path, { method = 'GET', body, headers = {} } = {}) {
  const finalHeaders = { ...headers }
  if (body !== undefined) finalHeaders['Content-Type'] = 'application/json'

  const token = getToken()
  if (token) finalHeaders.Authorization = `Bearer ${token}`

  let response
  try {
    response = await fetch(`${API_BASE}${path}`, {
      method,
      headers: finalHeaders,
      body: body === undefined ? undefined : JSON.stringify(body),
    })
  } catch {
    const err = new Error('Serveur injoignable. Vérifiez que l’API est démarrée.')
    err.status = 0
    throw err
  }

  const data = await response.json().catch(() => null)

  if (!response.ok) {
    if (response.status === 401 && token) {
      window.dispatchEvent(new Event('auth-error'))
    }
    const message = data?.message || data?.error || `Erreur ${response.status}`
    const err = new Error(message)
    err.status = response.status
    throw err
  }

  return data
}

export const api = {
  get: (path) => request(path),
  post: (path, body) => request(path, { method: 'POST', body }),
  patch: (path, body) => request(path, { method: 'PATCH', body }),
  delete: (path) => request(path, { method: 'DELETE' }),
}

export default api
