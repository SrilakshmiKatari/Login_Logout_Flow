import React, { useEffect, useState } from 'react'
import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import ProtectedRoute from './components/ProtectedRoute'
import Register from './pages/Register'
import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import { getMe, logout } from './api'

import './App.css'


export default function App() {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    getMe().then(r => setUser(r.user)).finally(() => setLoading(false))
  }, [])

  if (loading) return <p style={{ padding: 24 }}>Loading...</p>

  return (
    <>
      <Navbar user={user} onLogout={async () => { await logout(); setUser(null); }} />
      <Routes>
        <Route path="/" element={<div style={{ padding: 24 }}><h1>Welcome</h1><p>Simple session-based auth demo.</p></div>} />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path="/dashboard" element={<ProtectedRoute user={user}><Dashboard /></ProtectedRoute>} />
        <Route path="*" element={<div style={{ padding: 24 }}>Not found</div>} />
      </Routes>
    </>
  )
}
