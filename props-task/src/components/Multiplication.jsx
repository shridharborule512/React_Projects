import React from "react";

const Multiply = ({ num1, num2 }) => {
  return (
    <h3>Multiplication: {Number(num1) * Number(num2)}</h3>
  );
};

export default Multiply;