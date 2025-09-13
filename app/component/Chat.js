"use client";

import React, { useState, useRef, useEffect } from "react";

const Chat = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { from: "bot", text: "Hello! How can I assist you today?" },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const toggleChat = () => setIsOpen((prev) => !prev);

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMessage = { from: "user", text: input.trim() };
    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: userMessage.text }),
      });

      const data = await res.json();

      const botReply = res.ok
        ? data.reply || "No response from bot."
        : data.error || "Something went wrong.";

      setMessages((prev) => [...prev, { from: "bot", text: botReply }]);
    } catch (error) {
      setMessages((prev) => [
        ...prev,
        { from: "bot", text: "Network error occurred." },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {/* Chat Window */}
      {isOpen && (
        <div className="fixed bottom-20 right-8 w-80 max-h-[500px] bg-white rounded-xl shadow-2xl flex flex-col overflow-hidden z-[9999] border border-gray-200">
          <div className="bg-green-900 text-white p-4 font-semibold text-lg flex justify-between items-center">
            <span>Chat Support</span>
            <button
              onClick={toggleChat}
              className="text-white hover:text-gray-300 transition-colors"
            >
              ✕
            </button>
          </div>
          <div className="flex-1 p-4 overflow-y-auto space-y-3 bg-gray-50">
            {messages.map((msg, idx) => (
              <div
                key={idx}
                className={`p-3 rounded-lg max-w-[75%] break-words animate-fade ${
                  msg.from === "user"
                    ? "bg-gradient-to-r from-green-900 to-green-800 text-white ml-auto"
                    : "bg-white text-gray-800 border border-gray-200"
                }`}
              >
                {msg.text}
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>
          <div className="p-3 bg-white flex items-center gap-2 border-t border-gray-300">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Type your message..."
              className="flex-1 px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-900 transition-shadow"
              onKeyDown={(e) => e.key === "Enter" && handleSend()}
              disabled={loading}
            />
            <button
              onClick={handleSend}
              disabled={loading}
              className={`bg-green-900 text-white px-4 py-2 rounded-lg hover:bg-green-800 transition-colors ${
                loading ? "opacity-50 cursor-not-allowed" : ""
              }`}
            >
              {loading ? "Sending..." : "Send"}
            </button>
          </div>
        </div>
      )}

      {/* Chat Icon */}
      <div
        onClick={toggleChat}
        className="fixed bottom-8 right-8 bg-green-900 rounded-full p-3 shadow-lg z-[9999] cursor-pointer hover:scale-110 transition-transform duration-200"
      >
        <img src="/chat.png" alt="Chat Icon" className="w-12 h-12" />
      </div>
    </>
  );
};

export default Chat;
