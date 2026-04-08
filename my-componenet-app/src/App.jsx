import './App.css'
import Clothing from './components/Clothing'
import Home from './components/Home'
import Mobiles from './components/Mobiles'
import Welcome from './components/Welcome'
import Demo from './Demo'

function App() {
  let name="Shridhar"

  let a=10
  let b=20
  let sum=a+b

  return (
    <>
     <h1>Root component(app.jsx)</h1>

     <h1>Hello Welcome {name} </h1>

     <h2>Sum = {sum}</h2>

     <Demo />

     <Home/>
     <Clothing/>
     <Mobiles/>
     <Welcome/>

    </>
  )
}

export default App
