// src/pages/ChatPage.jsx
import React, { useState, useEffect, useRef } from "react";
import ChatMessage from "../components/ChatMessage";
import { sendMessageToAI } from "../utils/api/chatApi";

const ChatPage = () => {
  const [messages, setMessages] = useState([
    {
      text: "Hello! I am your AI Medical Assistant. How can I help you with your research today?",
      sender: "ai",
    },
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMessage = { text: input, sender: "user" };
    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setIsLoading(true);

    try {
      const aiReply = await sendMessageToAI(input);
      const aiMessage = { text: aiReply, sender: "ai" };
      setMessages((prev) => [...prev, aiMessage]);
    } catch (error) {
      const errorMessage = {
        text: "Something went wrong. Please try again.",
        sender: "ai",
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div
      className="flex flex-col h-[calc(100vh-4rem)] bg-base-300"
      data-theme="cyberpunk"
    >
      {/* Assuming your Layout provides the header, so we only render the chat part */}
      <main className="flex-1 overflow-y-auto p-4">
        <div className="space-y-4">
          {messages.map((msg, index) => (
            <ChatMessage key={index} message={msg} />
          ))}
          {isLoading && (
            <div className="chat chat-start">
              <div className="chat-bubble chat-bubble-secondary">
                <span className="loading loading-dots loading-md"></span>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>
      </main>
      <footer className="p-4 bg-base-100 sticky bottom-0">
        <form onSubmit={handleSubmit} className="form-control">
          <div className="input-group">
            <input
              type="text"
              placeholder="Ask a medical research question..."
              className="input input-bordered w-full"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              disabled={isLoading}
            />
            <button
              type="submit"
              className="btn btn-primary"
              disabled={isLoading}
            >
              Send
            </button>
          </div>
        </form>
      </footer>
    </div>
  );
};

export default ChatPage;
