import React, { useState } from 'react'
import './SignUp.css'
import { NavLink, useNavigate } from 'react-router-dom'

export default function SignUp() {
  const navigate = useNavigate();

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const handleClick = (e) => {
    e.preventDefault();
    console.log(fullName, email, password, confirmPassword);
    navigate("/");
  };

  return (
    <div className="signup-page">
      <form className="signup-card">
        <h2 className="signup-title">Create an account</h2>

        <label className="field">
          <span className="label-text">Full name</span>
          <input
            type="text"
            placeholder="Your full name"
            className="input"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
          />
        </label>

        <label className="field">
          <span className="label-text">Email</span>
          <input
            type="email"
            placeholder="you@example.com"
            className="input"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </label>

        <label className="field">
          <span className="label-text">Password</span>
          <input
            type="password"
            placeholder="Enter password"
            className="input"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </label>

        <label className="field">
          <span className="label-text">Confirm password</span>
          <input
            type="password"
            placeholder="Confirm password"
            className="input"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
          />
        </label>

        <button className="submit-btn" onClick={handleClick}>
          Sign up
        </button>
        <NavLink to="/login">Already have an account</NavLink>

        <p className="small">
          By signing up you agree to our <a href="#">Terms</a> and <a href="#">Privacy Policy</a>.
        </p>
      </form>
    </div>
  )
}
