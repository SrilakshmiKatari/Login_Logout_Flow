import React from 'react'
import { Link } from 'react-router-dom'

export default function Navbar({ user, onLogout }) {
  return (
    <nav style={{ display: 'flex', gap: 12, padding: 12, borderBottom: '1px solid #ddd' }}>
      <Link to="/">Home</Link>
      {user ? (
        <>
          <Link to="/dashboard">Dashboard</Link>
          <span style={{ marginLeft: 'auto' }}>{user.email}</span>
          <button onClick={onLogout}>Logout</button>
        </>
      ) : (
        <span style={{ marginLeft: 'auto' }}>
          <Link to="/login" style={{ marginRight: 8 }}>Login</Link>
          <Link to="/register">Register</Link>
        </span>
      )}
    </nav>
  )
}
