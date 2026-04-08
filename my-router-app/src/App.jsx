
import { Route, Routes } from 'react-router-dom'
import Navbar from './components/Navbar'
import Homepage from './pages/Homepage'
import Mobile from './pages/Mobile'
import Fashion from './Pages/Fashion'

function App() {
  return (
    <>
      <center>

        <h1>Welcome to My Routing App</h1>

        <Navbar/>

        <Routes>
              <Route path='/home' element={<Homepage/>}></Route>
              <Route path='/mobile' element={<Mobile/>}></Route>
              <Route path='/fashion' element={<Fashion/>}></Route>
        </Routes>
      </center>



    </>
  )
}

export default App