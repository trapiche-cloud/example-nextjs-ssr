'use client'

import { useState, useEffect } from 'react'

export default function Page() {
  const [count, setCount] = useState(0)

  useEffect(() => {
    fetch('/api/counter').then(r => r.json()).then(d => setCount(d.count))
  }, [])

  const change = async (action) => {
    const r = await fetch('/api/counter', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ action }),
    })
    const { count } = await r.json()
    setCount(count)
  }

  return (
    <div style={styles.container}>
      <h1 style={styles.label}>Next.js SSR on Trapiche</h1>
      <div style={styles.count}>{count}</div>
      <div style={styles.buttons}>
        <button style={styles.dec} onClick={() => change('decrement')}>−</button>
        <button style={styles.inc} onClick={() => change('increment')}>+</button>
      </div>
      <span style={styles.badge}>server-side counter · standalone SSR</span>
    </div>
  )
}

const styles = {
  container: {
    fontFamily: 'system-ui, sans-serif',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: '100vh',
    background: '#0f0f0f',
    color: '#fff',
    gap: '2rem',
  },
  label: { fontSize: '1.25rem', opacity: 0.5, letterSpacing: '0.05em', textTransform: 'uppercase' },
  count: { fontSize: '6rem', fontWeight: 700, lineHeight: 1 },
  buttons: { display: 'flex', gap: '1rem' },
  dec: { padding: '0.75rem 2rem', fontSize: '1.25rem', border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: 600, background: '#333', color: '#fff' },
  inc: { padding: '0.75rem 2rem', fontSize: '1.25rem', border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: 600, background: '#6366f1', color: '#fff' },
  badge: { fontSize: '0.75rem', opacity: 0.35 },
}
