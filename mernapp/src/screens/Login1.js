import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

export default function Login1() {
  const [credentials, setCredentials] = useState({ email: "", password: "" });
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch("http://localhost:5000/api/loginuser", {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email: credentials.email,
          password: credentials.password
        })
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        alert("❌ Invalid credentials. Please try again.");
        return;
      }

      
      alert("✅ Login successful");
      localStorage.setItem("userEmail", credentials.email);
     localStorage.setItem("authToken", result.authToken);
      console.log("Token saved:", localStorage.getItem("authToken"));
      navigate('/');
       // If user creation is successful
      

    } catch (err) {
      console.error("❌ Error in login request:", err.message);
      alert("Something went wrong during login. Please try again later.");
    }
  };

  const onChange = (e) => {
    setCredentials({ ...credentials, [e.target.name]: e.target.value });
  };

  return (
    <div>
      <div className="container mt-5">
        <h2 className="mb-4">Login</h2>
        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label htmlFor="exampleInputEmail1" className="form-label">Email address</label>
            <input
              type="email"
              className="form-control"
              name="email"
              value={credentials.email}
              onChange={onChange}
              id="exampleInputEmail1"
              required
            />
            <div id="emailHelp" className="form-text">
              We'll never share your email with anyone else.
            </div>
          </div>

          <div className="mb-3">
            <label htmlFor="exampleInputPassword1" className="form-label">Password</label>
            <input
              type="password"
              className="form-control"
              name="password"
              value={credentials.password}
              onChange={onChange}
              id="exampleInputPassword1"
              required
            />
          </div>

          <button type="submit" className="btn btn-primary">Login</button>
          <Link to="/createuser" className="btn btn-outline-danger ms-3">I am a new User</Link>
        </form>
      </div>
    </div>
  );
}
