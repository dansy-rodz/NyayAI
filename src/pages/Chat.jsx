import { useState } from "react";
import { GoogleGenerativeAI } from "@google/generative-ai";

// Load Gemini with API key from .env
const genAI = new GoogleGenerativeAI(import.meta.env.VITE_GEMINI_API_KEY);
const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash" });
export default function Chat() {
  const [messages, setMessages] = useState([
    { sender: "bot", text: "Hello! 👋 I’m NyayAI, your Legal Rights Advisor. How can I help you today?" }
  ]);
  const [input, setInput] = useState("");

const sendMessage = async (e) => {
  e.preventDefault();
  if (!input.trim()) return;

  // Add user message
  const newMessage = { sender: "user", text: input };
  setMessages([...messages, newMessage]);
  setInput("");

  try {
    // Call Gemini
    const result = await model.generateContent(input);
    const aiReply = result.response.text();

    // Add Gemini reply
    setMessages((prev) => [
      ...prev,
      { sender: "bot", text: aiReply }
    ]);
  } catch (error) {
    console.error(error);
    setMessages((prev) => [
      ...prev,
      { sender: "bot", text: "⚠️ Sorry, something went wrong." }
    ]);
  }
};


  return (
    <div className="flex flex-col h-screen bg-gray-100">
      <header className="bg-indigo-600 text-white p-4 text-lg font-bold">
        NyayAI Chat
      </header>

      <div className="flex-1 overflow-y-auto p-4 space-y-3">
        {messages.map((msg, i) => (
          <div
            key={i}
            className={`p-3 rounded-lg max-w-xs ${
              msg.sender === "user"
                ? "ml-auto bg-indigo-500 text-white"
                : "bg-gray-200 text-gray-800"
            }`}
          >
            {msg.text}
          </div>
        ))}
      </div>

      <form
        onSubmit={sendMessage}
        className="flex items-center p-3 border-t bg-white"
      >
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type your message..."
          className="flex-1 border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />
        <button
          type="submit"
          className="ml-2 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition"
        >
          Send
        </button>
      </form>
    </div>
  );
}
