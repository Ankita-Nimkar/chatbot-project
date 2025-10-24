import { useState } from "react";
import { Chatbot } from "supersimpledev";
import "./chatInput.css";

const ChatInput = ({ chatMessages, setChatMessages }) => {
  const [inputValue, setInputValue] = useState("");
  const handleInputChange = (event) => {
    setInputValue(event.target.value);
  };
  function handleClick() {
    const newChatMsg = {
      id: crypto.randomUUID(), // Simple ID generation for example
      sender: "user",
      message: inputValue,
    };
    setChatMessages((prevData) => [...prevData, newChatMsg]);

    const response = Chatbot.getResponse(inputValue);
    const newChatResponse = {
      message: response,
      sender: "robot",
      id: crypto.randomUUID(),
    };
    setChatMessages((prevData) => [...prevData, newChatResponse]);
    setInputValue("");
    console.log(chatMessages);
  }

  return (
    <div className="chat-input-container">
      <input
        className="chat-input-input"
        placeholder="Send a message to Chatbot"
        value={inputValue}
        onChange={handleInputChange}
      />
      <button className="chat-input-btn" onClick={handleClick}>
        Send
      </button>
    </div>
  );
};

export default ChatInput;
