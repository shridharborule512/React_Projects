import React from 'react'
import { useNavigate } from 'react-router-dom'

const Login = () => {
  const navigate = useNavigate()

  const handleSubmit = (e) => {
    e.preventDefault()
    navigate('/dash')
  }

  return (
    <div>
      <center>
        <h2>Login</h2>
      <form onSubmit={handleSubmit}>
        Username : <input type='text' /><br /><br />
        Password : <input type='password' /><br /><br />
        <button type='submit'>Login</button>
      </form>
      </center>
    </div>
  )
}

export default Login