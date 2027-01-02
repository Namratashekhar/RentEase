import React from "react";
import { Link } from "react-router-dom";
import "./Register.css";

function Register() {
  return (
    <div className="register-container">
      <form className="register-form">
        <h2>Create Account</h2>
        <p>Join RentEase today!</p>

        <input type="text" placeholder="Full Name" required />
        <input type="email" placeholder="Email Address" required />
        <input type="password" placeholder="Password" required />
        <input type="tel" placeholder="Phone Number" />

        <select defaultValue="" required>
          <option value="" disabled>Select Role</option>
          <option value="customer">Customer</option>
          <option value="vendor">Vendor</option>
        </select>

        <textarea placeholder="Address" rows="3" />

        <button type="submit">Register</button>

        <p>
          Already have an account?
          <Link to="/login"> Login</Link>
        </p>
      </form>
    </div>
  );
}

export default Register;