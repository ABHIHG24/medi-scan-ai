// src/components/ChatMessage.jsx
import React from "react";
import ReactMarkdown from "react-markdown";

/**
 * A reusable UI component for displaying a single chat message bubble.
 * @param {object} props - The component props.
 * @param {object} props.message - The message object.
 * @param {string} props.message.text - The text content of the message.
 * @param {string} props.message.sender - The sender of the message ('user' or 'ai').
 */
const ChatMessage = ({ message }) => {
  const { text, sender } = message;

  // Determine the alignment and color of the chat bubble based on the sender
  const isUser = sender === "user";
  const chatAlignment = isUser ? "chat-end" : "chat-start";
  const bubbleColor = isUser ? "chat-bubble-primary" : "chat-bubble-secondary";

  return (
    <div className={`chat ${chatAlignment}`}>
      <div className="chat-header">
        {/* Display the sender's name above the bubble */}
        {isUser ? "You" : "Medical AI"}
      </div>
      <div className={`chat-bubble ${bubbleColor}`}>
        {/* The 'prose' class from Tailwind Typography helps style the markdown output */}
        <div className="prose text-white max-w-none">
          {/* Use ReactMarkdown to correctly render formatted text from the AI */}
          <ReactMarkdown>{text}</ReactMarkdown>
        </div>
      </div>
    </div>
  );
};

export default ChatMessage;
