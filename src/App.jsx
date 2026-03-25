import React from 'react';
import './App.css';
import UserCard from './UserCard';

export default function App() {
  return (
    <div className="container">
      <h1>Team Members</h1>
      <UserCard name="Rajkumar" email="rajkumars@thestackly.com" role="Frontend Developer" />
      <UserCard name="Kumar" email="kumar@gmail.com" role="Designer" />
      <UserCard name="Kaviraj" email="kaviraj@gmail.com" role="Tester" />
      <UserCard name="Karthi" email="karthi@gmail.com" role="Manager" />
      <UserCard name="Muthu" email="muthu@gmail.com" role="Developer" />
    </div>
  );
}