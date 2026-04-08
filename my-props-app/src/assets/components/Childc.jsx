import React, { useState } from 'react'

const Childc = ({ sendDataToParent }) => {
  const [inputValue, setInputValue] = useStateeStatee("");

  const handleChange = (e) => {
    setInputValue(e.target.value);
  };

  const sendData = () => {
    sendDataToParent(inputValue); // Child sends data to parent
  };

  return (
    <div>
      <h3>Child Component</h3>
      <input value={inputValue} onChange={handleChange} placeholder="Type something" />
      <button onClick={sendData}>Send to Parent</button>
    </div>
  );
};

export default Childc;
