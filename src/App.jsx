import { Fragment, useState } from "react";
import Chat from "./components/Chat";
import Controls from "./components/Controls";
import Loader from "./components/Loader";
import SideBar from "./components/SideBar";
import { geminiResponse } from "./services/gemini";

const CHATS = [
  { id: 1, title: "How to use Udemy for Learning" },
  { id: 2, title: "How to use Canva" },
  { id: 3, title: "How are you?" },
  { id: 4, title: "ChatGPT vs Chaty" },
  { id: 5, title: "This is my country" },
];

const App = () => {
  const [messages, setMessages] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [chats, setChats] = useState(CHATS);

  function addMessages({ role, message }) {
    setMessages((prevMessages) => [
      ...prevMessages,
      { role: role, message: message },
    ]);
  }

  async function handleContentSend(message) {
    addMessages({ message: message, role: "user" });
    try {
      setIsLoading(true);
      const reply = await geminiResponse(message);
      addMessages({ message: reply, role: "bot" });
      console.log(reply);
    } catch (error) {
      const errorText = `this error ${error}`;
      addMessages({ role: "bot", message: errorText });
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="app-shell">
      {isLoading && <Loader />}

      {/* Header */}
      <header className="app-header">
        <div className="header-inner">
          <div className="header-brand">
            <img src="/chatbot_logo.svg" className="brand-logo" alt="Chaty logo" />
            <div className="header-status">
              <span className="status-dot" />
              <span className="status-text">Online</span>
            </div>
          </div>
          <div className="header-tagline">Your intelligent AI companion</div>
        </div>
      </header>

      {/* Main layout */}
      <div className="app-body">
        <SideBar chats={chats} />

        <div className="chat-area">
          <div className="chat-scroll-wrapper">
            <Chat messages={messages} />
          </div>
          <div className="controls-wrapper">
            <Controls isDisabled={isLoading} onSend={handleContentSend} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default App;
