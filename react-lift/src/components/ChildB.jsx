import React from "react";

const ChildB = ({ message }) => {
  return (
    <div
      style={{
        flex: 1,
        border: "1px solid #f44336",
        padding: "10px",
        borderRadius: "8px",
      }}
    >
      <h3>Child B (Receiver)</h3>
      <p><b>Message:</b> {message}</p>
    </div>
  );
};

export default ChildB;