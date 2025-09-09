import React from 'react'
import "./Home.css"
import { NavLink } from 'react-router-dom'

const Home = () => {
  return (
      <div className="home">
      <h1>Welcome to My App 🚀</h1>
      <p>Please choose an option below</p>
      <div className="btn-group">
        <NavLink to="/login" className="nav">
        <button className="btn login">Login</button>
        </NavLink>
       <NavLink to="/signup" className="nav">
           <button className="btn signup">Sign Up</button>
       </NavLink>
      
      </div>
    </div>
  )
}

export default Home
