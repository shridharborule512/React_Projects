import React, { useState } from "react";
import ShowEmployees from "./components/ShowEmployees";
import Add from "./components/Addition";
import Mul from "./components/Multiplication";
import Div from "./components/Division";
import Sub from "./components/Substraction";

function App() {
  const [employees, setEmployees] = useState([
    { id: 1, name: "Shridhar", salary: 50000 },
    { id: 2, name: "Amit", salary: 60000 },
    { id: 3, name: "Neha", salary: 70000 }
  ]);
  const [num1, setNum1] = useState("");
  const [num2, setNum2] = useState("");

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1> Welcome to effect app</h1>
     <h2>Enter num1:<input
        type="number"
        placeholder="Enter Number 1"
        value={num1}
        onChange={(e) => setNum1(e.target.value)}
      /></h2>

      <h2>Enter num2:<input
        type="number"
        placeholder="Enter Number 2"
        value={num2}
        onChange={(e) => setNum2(e.target.value)}
      /></h2>

      {/* Passing props */}
      <Add num1={num1} num2={num2} />
      <Sub num1={num1} num2={num2} />
      <Mul num1={num1} num2={num2} />
      <Div num1={num1} num2={num2} />


      <ShowEmployees employees={employees} />
    </div>
  );
}

export default App;