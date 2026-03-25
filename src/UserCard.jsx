import React from 'react'

export default function UserCard(props) {
  return (
    <div className="user-card">
      <h3>Name: {props.name}</h3>
      <p>Email: {props.email}</p>
      <p>Role: {props.role}</p>
    </div>
  )
}