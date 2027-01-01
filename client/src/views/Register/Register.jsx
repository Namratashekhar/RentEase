import React from "react";
  
function Register() {
  return (
    <div className="auth-container">
      <form className="auth-form">
        <h2>Create Account</h2>
        <p>Join RentEase today!</p>

        <input type="text" placeholder="Full Name" required />

        <input type="email" placeholder="Email Address" required />

        <input type="password" placeholder="Password" required />

        <input type="tel" placeholder="Phone Number" />

        <select required defaultValue="">
          <option value="" disabled>Select Role</option>
          <option value="customer">Customer</option>
          <option value="vendor">Vendor</option>
        </select>

        <textarea placeholder="Address"></textarea>

        <button type="submit">Register</button>

        <p>
          Already have an account? <a href="/login">Login</a>
        </p>
      </form>
    </div>
  );
}

export default Register;