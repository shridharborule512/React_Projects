import { useState } from 'react';
import './App.css';

function App() {
  const [name, setName] = useState("Tejas");
  const [Count, setCount] = useState(0);

  const handleClick = () => {
    setName("Shridhar");
    console.log("button clicked");
  }

  const handleIncrement = () => {
    setCount(Count + 1);
  }

  return (
    <center>
      <h1>Welcome to my mix app....{name}</h1>

      <button onClick={handleClick}>Click Me</button>
      <h2>Counter App</h2>
      <button onClick={handleIncrement}>Increment</button>
      <button onClick={()=>setCount (Count - 1)}>Decrement</button>
      <button onClick={()=>setCount (Count * 0)}>Reset</button>

      <h2>Count = {Count}</h2>
    </center>
  );
}

export default App;