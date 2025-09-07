import React from 'react'

export default function Dashboard({ user }) {
  return (
    <div className="container">
      <h2>Dashboard</h2>
      <p>Welcome, <strong>{user.email}</strong> 🎉</p>
    </div>
  )
}
