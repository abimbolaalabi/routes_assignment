import React, { useState } from 'react'
import "../pages/Login.css"
import { FaRegEye, FaRegEyeSlash } from "react-icons/fa";
import { NavLink, useNavigate } from 'react-router-dom';

const Login = () => {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const togglePassword = () => {
    setShowPassword((prev) => !prev);
  };

  const handleClick = (e) => {
    e.preventDefault(); // stop page reload
    console.log("Email:", email, "Password:", password);
    navigate("/");
  };

  return (
    <div className="mainBody">
      <div className="Login">
        <div className="welcomeSection">
          <img src="src/assets/curve.png" alt="" />
          <h1>Log In</h1>
        </div>

        <div className="input1">
          <label>Email</label>
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        <div className="input2">
          <label>Password</label>
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              width: "100%",
              backgroundColor: "azure",
            }}
          >
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            {showPassword ? (
              <FaRegEye
                style={{ width: "40px", cursor: "pointer" }}
                onClick={togglePassword}
              />
            ) : (
              <FaRegEyeSlash
                style={{ width: "40px", cursor: "pointer" }}
                onClick={togglePassword}
              />
            )}
          </div>
        </div>

        <div className="btn">
          <button onClick={handleClick}>Log In</button>
        </div>

        <div className="lastbtn">
          <NavLink to="/forgotpassword" className="nav">
            Forgot Password?
          </NavLink>
          <NavLink to="/signup" className="nav">
            I don't have an account
          </NavLink>
        </div>
      </div>
    </div>
  );
};

export default Login;
