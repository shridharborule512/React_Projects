import { Route, Routes, Navigate } from 'react-router-dom'
import './App.css'
import Home from './components/Home'
import Login from './components/Login'
import Dash from './components/Dashboard'
import Navbar from './components/Navbar'

function App() {
  return (
    <div>
      <Navbar />
      <Routes>
        <Route path='/' element={<Navigate to='/home' />} />
        <Route path='/home' element={<Home />} />
        <Route path='/login' element={<Login />} />
        <Route path='/dash' element={<Dash />} />
      </Routes>
    </div>
  )
}

export default App