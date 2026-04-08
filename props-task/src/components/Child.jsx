import React, { useState } from "react";

const Child = ({ sendDataToParent }) => {
  const [message, setMessage] = useState("");

  const handleSend = () => {
    sendDataToParent(message); 
    setMessage(""); 
  };

  return (
    <div style={{ marginTop: "20px" }}>
      <input
        type="text"
        placeholder="Enter message"
        value={message}
        onChange={(e) => setMessage(e.target.value)}
      />

      <button onClick={handleSend} style={{ marginLeft: "10px" }}>
        Send to Parent
      </button>
    </div>
  );
};

export default Child;