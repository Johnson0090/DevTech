import { useCallback, useEffect, useRef, useState } from 'react'
import { api } from '../lib/api'

/**
 * Fetch JSON from the API. Pass `null` as path to skip the request.
 * `loading` is true until the first answer for this path arrives.
 */
export default function useApi(path, { auth = true } = {}) {
  const [data, setData] = useState(null)
  const [error, setError] = useState(null)
  const controller = useRef(null)

  const reload = useCallback(async () => {
    if (!path) return
    controller.current?.abort()
    const next = new AbortController()
    controller.current = next
    try {
      const result = await api(path, { auth, signal: next.signal })
      if (!next.signal.aborted) {
        setData(result)
        setError(null)
      }
    } catch (caught) {
      if (caught.name !== 'AbortError' && !next.signal.aborted) setError(caught)
    }
  }, [path, auth])

  useEffect(() => {
    // Data fetching: this hook only updates state after the request resolves.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    reload()
    return () => controller.current?.abort()
  }, [reload])

  const loading = Boolean(path) && data === null && error === null

  return { data, loading, error, reload, setData }
}
