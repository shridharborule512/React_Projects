import React, { useState } from "react";
import "./App.css";
import { FaEye, FaEyeSlash } from "react-icons/fa";

function App() {
  const [user, setUser] = useState({
    name: "",
    mail: "",
    pass: ""
  });

  const [showPassword, setShowPassword] = useState(false);

  // Handle input change
  const handleChange = (e) => {
    const { name, value } = e.target;

    setUser({
      ...user,
      [name]: value
    });
  };

  // Handle submit
  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      user.name === "Shridhar" &&
      user.pass === "tka123" &&
      user.mail === "shridhar@gmail.com"
    ) {
      alert("✅ Login Successful");
    } else {
      alert("❌ Login Failed");
    }
  };

  return (
    <div className="app-container">
      <h2>Welcome to my 2nd rendering app</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          placeholder="Enter Name"
          value={user.name}
          onChange={handleChange}
        />

        <input
          type="email"
          name="mail"
          placeholder="Enter Email"
          value={user.mail}
          onChange={handleChange}
        />

        {/* Password with eye icon */}
        <div className="password-container">
          <input
            type={showPassword ? "text" : "password"}
            name="pass"
            placeholder="Enter Password"
            value={user.pass}
            onChange={handleChange}
          />

          <span onClick={() => setShowPassword(!showPassword)}>
            {showPassword ? <FaEyeSlash /> : <FaEye />}
          </span>
        </div>

        <button type="submit">Login</button>
      </form>
    </div>
  );
}

export default App;