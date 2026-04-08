import { useState } from 'react'
import './App.css'

function App() {
  let [uname,setUname]=useState("")
  let [upass,setUpass]=useState("")
  let [msg,setMsg]=useState("")

  const handleChange =(e)=>{
    setUname(e.target.value)
    console.log(uname)
  }
   const handleChange1 =(e)=>{
    setUpass(e.target.value)
    console.log(upass)
  }
  const handleSubmit=(e)=>{
   e.preventDefault()
   console.log("login start")
    if (uname=="Shridhar" && upass =="tka123") {

      setMsg("login succcess")
      
    } else {
      setMsg("login failed")
  
    }
    console.log("login end")
   
  }

  return (
    <>
      <center>
        <form onSubmit={handleSubmit}>
          <h2> welcome to login </h2>
          <h2>Enter Username:<input type='text' name="username" onClick={handleChange}></input></h2>
          <h2>Enter  Password:<input type='text' name="password" onClick={handleChange1}></input></h2>
          <button type='submit' >Login</button>
          <h2>{msg}</h2>
        </form>
      </center>
    </>
  )
}

export default App
