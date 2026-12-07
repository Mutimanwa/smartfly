import { useCallback, useEffect, useState } from 'react'
import { api } from '../services/api'

/**
 * Récupère une ressource API avec gestion de chargement / erreur / rechargement.
 */
export default function useFetch(path, { enabled = true } = {}) {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(Boolean(path) && enabled)
  const [error, setError] = useState('')
  const [reloadKey, setReloadKey] = useState(0)

  useEffect(() => {
    if (!path || !enabled) {
      return undefined
    }
    let cancelled = false

    api
      .get(path)
      .then((result) => {
        if (cancelled) return
        setData(result)
        setError('')
      })
      .catch((err) => {
        if (cancelled) return
        setError(err?.message || 'Une erreur est survenue')
      })
      .finally(() => {
        if (cancelled) return
        setLoading(false)
      })

    return () => {
      cancelled = true
    }
  }, [path, enabled, reloadKey])

  const reload = useCallback(() => {
    setLoading(true)
    setError('')
    setReloadKey((key) => key + 1)
  }, [])

  return { data, loading, error, reload, setData }
}
