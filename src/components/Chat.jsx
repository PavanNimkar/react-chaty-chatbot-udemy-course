import React from "react";

const Chat = ({ messages }) => {
  return (
    <div className="flex flex-col gap-3">
      <div className="mx-auto my-5 text-3xl">How can I help you Today?</div>
      {messages.map(({ role, message }, index) => {
        return (
          <div key={index} data-role={role} className="w-full">
            <div
              className={`w-[90%] mx-auto p-2 my-2 rounded-xl flex bg-gray-100 ${role === "user" ? "justify-end" : "justify-start"}`}
            >
              {message}
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default Chat;
