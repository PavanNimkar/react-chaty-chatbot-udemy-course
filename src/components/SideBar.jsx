import React from "react";

const NewChatIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" width="16" height="16">
    <path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
  </svg>
);

const ChatIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" width="14" height="14">
    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const SideBar = ({ chats }) => {
  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <span className="sidebar-title">Conversations</span>
        <button className="new-chat-btn" title="New chat">
          <NewChatIcon />
        </button>
      </div>

      <div className="sidebar-section-label">Recent</div>

      <ul className="chat-list">
        {chats.map((chat, i) => (
          <li key={chat.id}>
            <button
              className={`chat-list-item ${i === 0 ? "chat-item-active" : ""}`}
            >
              <span className="chat-item-icon">
                <ChatIcon />
              </span>
              <span className="chat-item-title">{chat.title}</span>
            </button>
          </li>
        ))}
      </ul>

      <div className="sidebar-footer">
        <div className="sidebar-user">
          <div className="sidebar-user-avatar">U</div>
          <div className="sidebar-user-info">
            <span className="sidebar-user-name">You</span>
            <span className="sidebar-user-plan">Free Plan</span>
          </div>
        </div>
      </div>
    </aside>
  );
};

export default SideBar;
