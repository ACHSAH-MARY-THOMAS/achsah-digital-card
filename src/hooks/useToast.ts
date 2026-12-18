import { useCallback, useEffect, useState } from 'react'

export function useToast() {
  const [message, setMessage] = useState<{ text: string } | null>(null)

  useEffect(() => {
    if (!message) return
    const timer = setTimeout(() => setMessage(null), 3500)
    return () => clearTimeout(timer)
  }, [message])

  const notify = useCallback((text: string) => setMessage({ text }), [])
  return { text: message?.text ?? '', notify }
}
