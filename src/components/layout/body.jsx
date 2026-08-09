import { useState, useRef, useEffect } from "react";
import Markdown from "react-markdown";

import ChatBox from "./chatbox";

// ยังไม่เชื่อม backend/local AI ใดๆ — เป็นแค่คำตอบตัวอย่างฝั่ง frontend
const PLACEHOLDER_REPLY =
  "นี่คือข้อความตัวอย่าง ยังไม่ได้เชื่อมต่อ AI backend — เพิ่ม logic เรียก Tauri `invoke()` หรือ API ที่ต้องการได้ในฟังก์ชัน `handleSend`";

export default function Body({ resetKey }) {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef(null);
  const hasMessages = messages.length > 0;

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, loading]);

  // ปุ่ม "New Chat" ใน sidebar จะเพิ่มค่า resetKey ทำให้เคลียร์บทสนทนาปัจจุบัน
  useEffect(() => {
    if (resetKey === undefined) return;
    setMessages([]);
    setInput("");
    setLoading(false);
  }, [resetKey]);

  const handleSend = () => {
    const text = input.trim();
    if (!text || loading) return;

    setMessages((prev) => [...prev, { role: "user", content: text }]);
    setInput("");
    setLoading(true);

    // TODO: จุดเชื่อมต่อ backend จริง เช่น
    // const reply = await invoke("ask_ai", { message: text });
    setTimeout(() => {
      setMessages((prev) => [...prev, { role: "ai", content: PLACEHOLDER_REPLY }]);
      setLoading(false);
    }, 700);
  };

  return (
    <div className="main-body">
      <div
        className="chat-glow"
        style={{
          top: "-160px",
          left: "50%",
          transform: "translateX(-50%)",
          width: 520,
          height: 520,
          background: "var(--purple)",
          opacity: 0.18,
        }}
      />
      <div
        className="chat-glow"
        style={{
          top: "30%",
          right: "-130px",
          width: 420,
          height: 420,
          background: "var(--pink)",
          opacity: 0.1,
        }}
      />

      <div className={`chat-hero ${hasMessages ? "is-hidden" : ""}`}>
        <h1>Ask Anything!</h1>
        <p>Type something you want to ask Ai and start talking to them</p>
      </div>

      <div ref={scrollRef} className={`chat-messages ${hasMessages ? "" : "is-hidden"}`}>
        {messages.map((m, i) => (
          <div key={i} className={`msg-row ${m.role === "user" ? "user" : "ai"}`}>
            <div className={m.role === "user" ? "msg-user" : "msg-ai"}>
              {m.role === "user" ? m.content : <Markdown>{m.content}</Markdown>}
            </div>
          </div>
        ))}

        {loading && (
          <div className="msg-row ai">
            <div className="typing-dots">
              <span className="dot" />
              <span className="dot" />
              <span className="dot" />
            </div>
          </div>
        )}
      </div>

      <div
        className={`composer-wrap ${hasMessages ? "is-docked" : ""}`}
        style={{ top: hasMessages ? "calc(100% - 66px)" : "50%" }}
      >
        <ChatBox value={input} onChange={setInput} onSubmit={handleSend} loading={loading} />
        {!hasMessages && (
          <div className="composer-hint">Enter to send · Shift+Enter to new line</div>
        )}
      </div>
    </div>
  );
}