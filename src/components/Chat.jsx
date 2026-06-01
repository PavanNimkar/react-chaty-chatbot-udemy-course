import { useEffect, useRef } from "react";
import Markdown from "react-markdown";

const BotAvatar = () => (
  <div className="avatar bot-avatar" title="Chaty">
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="12" cy="8" r="4" fill="currentColor" opacity="0.9" />
      <path d="M5 20c0-3.866 3.134-7 7-7s7 3.134 7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" opacity="0.6" />
      <circle cx="7" cy="8" r="1.5" fill="currentColor" opacity="0.4" />
      <circle cx="17" cy="8" r="1.5" fill="currentColor" opacity="0.4" />
    </svg>
  </div>
);

const UserAvatar = () => (
  <div className="avatar user-avatar" title="You">
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="12" cy="8" r="4" fill="currentColor" />
      <path d="M5 20c0-3.866 3.134-7 7-7s7 3.134 7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  </div>
);

const EmptyState = () => (
  <div className="empty-state">
    <div className="empty-icon">
      <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="24" cy="24" r="20" stroke="currentColor" strokeWidth="2" opacity="0.3" />
        <path d="M16 20h16M16 28h10" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
        <circle cx="34" cy="28" r="3" fill="currentColor" opacity="0.5" />
      </svg>
    </div>
    <h2 className="empty-title">How can I help you today?</h2>
    <p className="empty-subtitle">Ask me anything — I'm Chaty, your AI assistant.</p>
    <div className="empty-suggestions">
      {["Explain a concept", "Write some code", "Summarize text", "Brainstorm ideas"].map((s) => (
        <span key={s} className="suggestion-chip">{s}</span>
      ))}
    </div>
  </div>
);

const Chat = ({ messages }) => {
  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  return (
    <div className="chat-container">
      {messages.length === 0 ? (
        <EmptyState />
      ) : (
        <div className="messages-list">
          {messages.map(({ role, message }, index) => (
            <div
              key={index}
              className={`message-row ${role === "user" ? "message-user" : "message-bot"}`}
            >
              {role === "bot" && <BotAvatar />}
              <div className={`message-bubble ${role === "user" ? "bubble-user" : "bubble-bot"}`}>
                <Markdown>{message}</Markdown>
              </div>
              {role === "user" && <UserAvatar />}
            </div>
          ))}
        </div>
      )}
      <div ref={messagesEndRef} />
    </div>
  );
};

export default Chat;
