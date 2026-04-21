import React, { useState } from "react";
import "./App.css";

export default function LoginSignup() {
  const [activeTab, setActiveTab] = useState("login");

  return (
    <div className="container">
      <div className="tab-container">
        <button
          className={activeTab === "login" ? "tab active" : "tab"}
          onClick={() => setActiveTab("login")}
        >
          Login
        </button>
        <button
          className={activeTab === "signup" ? "tab active" : "tab"}
          onClick={() => setActiveTab("signup")}
        >
          Signup
        </button>
      </div>

      {activeTab === "login" && (
        <div className="form-box">
          <h2>Login Form</h2>

          <input type="email" placeholder="Email Address" />
          <input type="password" placeholder="Password" />

          <div className="forgot">
            <a href="#">Forgot password?</a>
          </div>

          <button className="btn">Login</button>

          <p className="switch">
            Not a member?{" "}
            <span onClick={() => setActiveTab("signup")}>
              Signup now
            </span>
          </p>
        </div>
      )}

      {activeTab === "signup" && (
        <div className="form-box">
          <h2>Signup Form</h2>

          <input type="email" placeholder="Email Address" />
          <input type="password" placeholder="Password" />

          <button className="btn">Signup</button>

          <p className="switch">
            Already a member?{" "}
            <span onClick={() => setActiveTab("login")}>
              Login
            </span>
          </p>
        </div>
      )}
    </div>
  );
}