import React, { useState } from "react";
import Add from "./components/Addition";
import Mul from "./components/Multiplication";
import Div from "./components/Division";
import Sub from "./components/Substraction";
import Child from "./components/Child";

function App() {
  const [num1, setNum1] = useState("");
  const [num2, setNum2] = useState("");
  const [childMessage, setChildMessage] = useState(""); 

  const handleChildData = (data) => {
    setChildMessage(data);
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>Welcome to props task app</h1>

      <h2>
        Enter num1:
        <input type="number"value={num1}onChange={(e) => setNum1(e.target.value)}/>
      </h2>

      <h2>
        Enter num2:
        <input type="number" value={num2}onChange={(e) => setNum2(e.target.value)}/>
      </h2>

      <Add num1={num1} num2={num2} />
      <Sub num1={num1} num2={num2} />
      <Mul num1={num1} num2={num2} />
      <Div num1={num1} num2={num2} />

      <h2>Greeting from child to root component</h2>
      <Child sendDataToParent={handleChildData} />

      <h3>Message from Child: {childMessage}</h3>
    </div>
  );
}

export default App;