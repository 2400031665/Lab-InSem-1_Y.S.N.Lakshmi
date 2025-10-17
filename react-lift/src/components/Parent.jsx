import React, { useState } from "react";
import ChildA from "./ChildA";
import ChildB from "./ChildB";

const Parent = () => {
  const [message, setMessage] = useState("Default from Parent!");

  // This function will be passed to ChildA
  const handleMessageChange = (newMessage) => {
    setMessage(newMessage);
  };

  return (
    <div
      style={{
        border: "2px solid #4caf50",
        borderRadius: "10px",
        padding: "20px",
        marginTop: "20px",
      }}
    >
      <h2>Parent Component</h2>
      <p><b>Shared Message:</b> {message}</p>

      <div style={{ display: "flex", gap: "20px" }}>
        <ChildA onMessageChange={handleMessageChange} />
        <ChildB message={message} />
      </div>
    </div>
  );
};

export default Parent;