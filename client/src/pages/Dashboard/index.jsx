import React, { useEffect, useState } from 'react'
import { api } from '../api'

export default function Dashboard() {
  const [message, setMessage] = useState('')
  useEffect(() => {
    api('/secret').then(r => setMessage(r.message)).catch(() => setMessage(''))
  }, [])
  return (
    <div style={{ maxWidth: 720, margin: '48px auto' }}>
      <h2>Dashboard (Protected)</h2>
      <p>{message}</p>
    </div>
  )
}
