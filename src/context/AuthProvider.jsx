import { useCallback, useEffect, useMemo, useState } from 'react'
import { jwtDecode } from 'jwt-decode'
import { api } from '../services/api'
import { AuthContext } from './auth'

const readStoredToken = () => {
  try {
    return localStorage.getItem('token')
  } catch {
    return null
  }
}

const userFromToken = (token) => {
  try {
    const decoded = jwtDecode(token)
    if (decoded.exp * 1000 <= Date.now()) return null
    return {
      id: decoded.id,
      name: decoded.name || 'Utilisateur',
      email: decoded.email || '',
      role: decoded.role || 'client',
    }
  } catch {
    return null
  }
}

export default function AuthProvider({ children }) {
  const [token, setToken] = useState(readStoredToken)
  const [user, setUser] = useState(() => {
    const stored = readStoredToken()
    return stored ? userFromToken(stored) : null
  })

  const logout = useCallback(() => {
    try {
      localStorage.removeItem('token')
    } catch {
      /* stockage indisponible */
    }
    setToken(null)
    setUser(null)
  }, [])

  // Synchronise le profil complet (nom, email) depuis l'API
  useEffect(() => {
    if (!token) return undefined
    let cancelled = false

    api
      .get('/auth/me')
      .then((profile) => {
        if (cancelled) return
        setUser({ id: profile._id, name: profile.name, email: profile.email, role: profile.role })
      })
      .catch((err) => {
        if (cancelled) return
        if (err.status === 401) logout()
      })

    return () => {
      cancelled = true
    }
  }, [token, logout])

  useEffect(() => {
    const handleAuthError = () => logout()
    window.addEventListener('auth-error', handleAuthError)
    return () => window.removeEventListener('auth-error', handleAuthError)
  }, [logout])

  const login = useCallback((newToken, profile) => {
    try {
      localStorage.setItem('token', newToken)
    } catch {
      /* stockage indisponible */
    }
    setToken(newToken)
    setUser(profile || userFromToken(newToken))
  }, [])

  const refreshUser = useCallback(async () => {
    const profile = await api.get('/auth/me')
    setUser({ id: profile._id, name: profile.name, email: profile.email, role: profile.role })
    return profile
  }, [])

  const value = useMemo(
    () => ({ token, user, login, logout, refreshUser, isAuthenticated: Boolean(user) }),
    [token, user, login, logout, refreshUser]
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
