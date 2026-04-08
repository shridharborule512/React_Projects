import React, { useState } from 'react'
import "./Login.css";

const Login = () => {
  const [user, setUser] = useState({
    name: "",
    mail: "",
    pass: ""
  });

  const [msg, setMsg] = useState("");
  const [showPassword, setShowPassword] = useState(false);

const handleChange = (e) => {
    const { name, value } = e.target;

    setUser({
      ...user,
      [name]: value
    })
    console.log(name)
  };
  const handleSubmit=(e)=>{
   e.preventDefault();

    if (
      user.name === "Shridhar" &&
      user.pass === "tka123" &&
      user.mail === "shridhar@gmail.com"
    ) {
      setMsg("Login Success");
      alert( "Login Success")
        } else {
      setMsg("Login Failed");
      alert("Login Failed");
    }
   
  }

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <h2>
          Enter username:<input
            type="text"
            name="name"
            value={user.name}
            onChange={handleChange}
          />
        </h2>

        <h2>
          Enter Mail:
          <input
            type="text"
            name="mail"
            value={user.mail}
            onChange={handleChange}
          />
        </h2>

        <h2>
          Enter Password:
          <input
            type={showPassword ? "text" : "password"}
            name="pass"
            value={user.pass}
            onChange={handleChange}
          />
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
          >
            {showPassword ? "Hide" : "Show"}
          </button>
        </h2>

        <button type="submit">Login</button>
        <h2>{msg}</h2>
      </form>
    </div>
  )
}

export default Login
