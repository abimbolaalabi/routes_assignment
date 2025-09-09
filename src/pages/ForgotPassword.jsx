import React from 'react'
import "./ForgotPassword.css"
import { NavLink, useNavigate } from 'react-router-dom'
const ForgotPassword = () => {
  const navigate = useNavigate()
  const handleSubmit = () => {
    navigate("/")
  }
  return (
   <div className="forgot-container">
      <h2>Forgot Password</h2>
      <p>Enter your email to reset your password</p>
      <form>
        <input type="email" placeholder="Enter your email" />
        <button type="submit" onClick={handleSubmit}>Reset Password</button>
        <NavLink to="/login" className="navlink">Back to Login</NavLink>
      </form>
    </div>
  )
}

export default ForgotPassword
