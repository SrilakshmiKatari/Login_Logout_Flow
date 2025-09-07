import React from 'react'
import { Link } from 'react-router-dom'
import './Navbar.css'

export default function Navbar({ user, onLogout }) {
  return (
    <nav className="navbar">
      <Link to="/">Home</Link>
      {user ? (
        <>
          <Link to="/dashboard">Dashboard</Link>
          <div className="right">
            <span>{user.email}</span>
            <button onClick={onLogout}>Logout</button>
          </div>
        </>
      ) : (
        <div className="right">
          <Link to="/login">Login</Link>
          <Link to="/register">Register</Link>
        </div>
      )}
    </nav>
  )
}
