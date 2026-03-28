import { useState } from "react";
import { askAI } from "../services/ai";

const Chatbot = () => {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<any[]>([]);

  const send = async () => {
    if (!input) return;

    setMessages([...messages, { role: "user", text: input }]);

    const res = await askAI(input);

    setMessages((prev) => [...prev, { role: "bot", text: res }]);
    setInput("");
  };

  return (
    <>
      {/* 🔵 Floating Button */}
      <button
        onClick={() => setOpen(!open)}
        className="fixed bottom-6 right-6 bg-green-500 text-white p-4 rounded-full shadow-lg hover:bg-green-600"
      >
        💬
      </button>

      {/* 💬 Chat Window */}
      {open && (
        <div className="fixed bottom-20 right-6 w-80 bg-white rounded-2xl shadow-xl p-4 border">
          <h2 className="font-bold mb-2">AI Assistant</h2>

          <div className="h-60 overflow-y-auto space-y-2 text-sm">
            {messages.map((m, i) => (
              <div
                key={i}
                className={`p-2 rounded ${m.role === "user"
                    ? "bg-green-500 text-white text-right"
                    : "bg-gray-100"
                  }`}
              >
                {m.text}
              </div>
            ))}
          </div>

          <div className="flex gap-2 mt-2">
            <input
              className="border p-2 flex-1 rounded"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask something..."
            />
            <button
              onClick={send}
              className="bg-green-500 text-white px-3 rounded"
            >
              Send
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default Chatbot;