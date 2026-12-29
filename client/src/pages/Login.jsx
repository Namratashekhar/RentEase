import React from "react";

function Login() {
  return (
    <div className="auth-container">
      <form className="auth-form">
        <h2>Welcome Back!</h2>
        <p>Login to your RentEase account</p>

        <input type="email" placeholder="Email Address" required />

        <input type="password" placeholder="Password" required />

        <button type="submit">Login</button>

        <p>
          Don't have an account? <a href="/register">Register</a>
        </p>
      </form>
    </div>
  );
}

export default Login;