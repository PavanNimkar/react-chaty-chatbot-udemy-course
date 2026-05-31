import React, { useState } from "react";

const Controls = ({ onSend }) => {
  const [content, setContent] = useState("");

  function handleContentChange(event) {
    setContent(event.target.value);
  }

  function handleContentSend() {
    if (content.length > 0) {
      onSend(content);
      setContent("");
    }
  }

  function handleEnterPress(event) {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      handleContentSend();
    }
  }

  return (
    <div className="flex justify-between gap-2 p-3 w-[90%] mx-auto items-center rounded-b-2xl">
      <textarea
        rows={1}
        placeholder="Type your message..."
        className="
      flex-1
      resize-none
      rounded-2xl
      border
      border-gray-300
      px-4
      py-3
      outline-none
      focus:border-black-500
      focus:ring-2
      focus:ring-black-200
      max-h-40
      overflow-y-auto"
        value={content}
        onChange={handleContentChange}
        onKeyDown={handleEnterPress}
      />

      <button
        className="px-5 py-3 rounded-2xl cursor-pointer"
        onClick={handleContentSend}
      >
        <SendIcon />
      </button>
    </div>
  );
};

const SendIcon = () => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      height="24px"
      viewBox="0 -960 960 960"
      width="24px"
      fill="#666666"
    >
      <path d="M120-160v-240l320-80-320-80v-240l760 320-760 320Z" />
    </svg>
  );
};
export default Controls;
