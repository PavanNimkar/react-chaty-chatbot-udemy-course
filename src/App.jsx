import React, { Fragment, useState } from "react";
import Chat from "./components/Chat";
import Controls from "./components/Controls";
import { GoogleGenAI, ThinkingLevel } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: import.meta.env.VITE_GEMINI_API_KEY });

const App = () => {
  const [messages, setMessages] = useState([]);

  function addMessages({ role, message }) {
    setMessages((prevMessages) => [
      ...prevMessages,
      { role: role, message: message },
    ]);
  }
  async function handleContentSend(message) {
    addMessages({ message: message, role: "user" });

    try {
      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: message,
        config: {
          systemInstruction: "You are a AI Assistant. Your name is Chaty.",
        },
      });
      const reply = response.text;
      addMessages({ message: reply, role: "bot" });
    } catch (error) {
      const errorText = `this error ${error}`;
      addMessages({ role: "bot", message: errorText });
    }
  }

  return (
    <Fragment>
      <header className="flex justify-center my-10">
        <img src="/chatbot_logo.svg" className="w-50" />
      </header>
      <main className="flex flex-col justify-center h-[75vh] w-1/2 mx-auto bg-white">
        <div className="w-full h-full rounded-2xl">
          <Chat messages={messages} />
        </div>
        <Controls onSend={handleContentSend} />
      </main>
    </Fragment>
  );
};

export default App;
