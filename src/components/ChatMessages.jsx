import React from "react";
import { useRef, useEffect } from "react";
import { ChatMessage } from "./ChatMessage";
import "./chatMessages.css";
const ChatMessages = ({ chatMessages }) => {
  const chatMessagesRef = useRef(null);
  useEffect(() => {
    const containerElem = chatMessagesRef.current;

    containerElem.scrollTo({
      top: containerElem.scrollHeight,
      behavior: "smooth",
    });
  }, [chatMessages]);

  return (
    <div className="chat-messages-container" ref={chatMessagesRef}>
      {chatMessages.map((chatMessage) => {
        return (
          <ChatMessage
            message={chatMessage.message}
            sender={chatMessage.sender}
            key={chatMessage.id}
          />
        );
      })}
    </div>
  );
};

export default ChatMessages;
