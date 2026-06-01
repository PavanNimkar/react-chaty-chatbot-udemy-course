import { useEffect, useRef, useState } from "react";
import TextareaAutosize from "react-textarea-autosize";

const SendIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" width="20" height="20">
    <path d="M22 2L11 13" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M22 2L15 22L11 13L2 9L22 2Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const Controls = ({ isDisabled = false, onSend }) => {
  const textareaRef = useRef(null);
  const [content, setContent] = useState("");

  useEffect(() => {
    if (!isDisabled) {
      textareaRef.current?.focus();
    }
  }, [isDisabled]);

  function handleContentChange(event) {
    setContent(event.target.value);
  }

  function handleContentSend() {
    if (content.trim().length > 0) {
      onSend(content.trim());
      setContent("");
    }
  }

  function handleEnterPress(event) {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      handleContentSend();
    }
  }

  const canSend = content.trim().length > 0 && !isDisabled;

  return (
    <div className="controls-bar">
      <div className="controls-inner">
        <div className={`input-wrapper ${isDisabled ? "input-disabled" : ""}`}>
          <TextareaAutosize
            rows={1}
            maxRows={6}
            placeholder="Message Chaty… (Enter to send, Shift+Enter for new line)"
            disabled={isDisabled}
            ref={textareaRef}
            className="chat-textarea"
            value={content}
            onChange={handleContentChange}
            onKeyDown={handleEnterPress}
          />
          <button
            className={`send-button ${canSend ? "send-active" : "send-inactive"}`}
            onClick={handleContentSend}
            disabled={!canSend}
            aria-label="Send message"
          >
            <SendIcon />
          </button>
        </div>
        <p className="controls-hint">
          Chaty can make mistakes. Consider verifying important info.
        </p>
      </div>
    </div>
  );
};

export default Controls;
