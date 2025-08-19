import React, { useState } from "react";
import axios from "axios";
import { MessageCircle, Send } from "lucide-react";

const ChatPopup = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");

  const handleSendMessage = async () => {
    if (!input.trim()) return;

    const userMessage = { text: input, sender: "user" };
    setMessages((prev) => [...prev, userMessage]);
    setInput("");

    try {
      const response = await axios.post("http://localhost:5000/api/v1/chat", {
        message: input,
      });
      const aiResponse = { text: response.data.reply, sender: "ai" };
      setMessages((prev) => [...prev, aiResponse]);
    } catch (error) {
      console.error("Error sending message:", error);
    }
  };

  return (
    <div className="fixed bottom-6 right-6">
      {/* Chat Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="btn btn-circle btn-primary shadow-lg"
      >
        <MessageCircle className="w-6 h-6" />
      </button>

      {/* Chat Box */}
      {isOpen && (
        <div className="absolute bottom-14 right-0 w-80 bg-white shadow-lg rounded-lg p-4 border border-gray-300">
          <h3 className="font-semibold text-gray-900">AI Chat Assistant</h3>
          <div className="max-h-60 overflow-y-auto my-3 p-2 border rounded-lg bg-gray-100 text-gray-900">
            {messages.length === 0 ? (
              <p className="text-gray-500 text-sm">
                Ask any health-related questions!
              </p>
            ) : (
              messages.map((msg, index) => (
                <div
                  key={index}
                  className={`p-2 my-1 rounded-lg ${
                    msg.sender === "user"
                      ? "bg-blue-500 text-white ml-auto"
                      : "bg-gray-200 text-gray-900"
                  }`}
                >
                  {msg.text}
                </div>
              ))
            )}
          </div>
          <div className="flex items-center gap-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              className="input input-bordered flex-1"
              placeholder="Type a message..."
            />
            <button onClick={handleSendMessage} className="btn btn-primary">
              <Send className="w-5 h-5" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default ChatPopup;
