import { useState } from 'react'
import './App.css'

function App() {
  let [name,setName] =useState("")
  let [pass,setPass] =useState("")
  let [msg,setMsg]=useState("")


  const handleUsername= (e)=>{
    console.log(e.target.name)
    console.log(e.target.value)
    setName(e.target.value)

  } 
  const handlePassword= (e)=>{
    console.log(e.target.name)
    console.log(e.target.value)
    setPass(e.target.value)

  } 
  const handleLogin =()=>{
    if (name==="Shridhar" && pass==="Tka123") {
     setMsg("Login success")
      
    } else {
     setMsg("Login Failed")

    }
  }

  return (
    <>
     <center>
      <h2> Welcome To My Event App {name}</h2>

      <h2>Enter Username<input type="text" name="username" onChange={handleUsername}/> </h2><br></br>

      <h2>Enter Password <input type="text" name="username" onChange={handlePassword} /> </h2><br></br>
      
      <button onClick={handleLogin}>login</button>
      <h2 id="msg">{msg}</h2>

     </center>
     <AddEmployee/>
    </>
  )
}

export default App
