import React from "react";
import userImage from "../images/user.png";
import robotImage from "../images/robot.png";
import "./chatMessage.css";
export const ChatMessage = ({ sender, message }) => {
  return (
    <div
      className={sender === "user" ? "chat-message-user" : "chat-message-robot"}
    >
      {sender === "user" && (
        <img className="chat-message-profile" src={userImage} width="50" />
      )}
      <div className="chat-msg-msg">{message}</div>
      {sender === "robot" && (
        <img className="chat-message-profile" src={robotImage} width="50" />
      )}
    </div>
  );
};
