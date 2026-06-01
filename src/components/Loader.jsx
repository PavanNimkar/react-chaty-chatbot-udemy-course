import React from "react";

const Loader = () => {
  return (
    <div className="loader-overlay">
      <div className="typing-indicator">
        <div className="typing-dot" style={{ animationDelay: "0ms" }} />
        <div className="typing-dot" style={{ animationDelay: "160ms" }} />
        <div className="typing-dot" style={{ animationDelay: "320ms" }} />
      </div>
    </div>
  );
};

export default Loader;
