import { useState, useEffect, useMemo } from "react";
import { Search, X, MessageSquare, Folder } from "lucide-react";

// TODO: แทนที่ mock data สองก้อนนี้ด้วยข้อมูลจริงจาก backend/local storage
const MOCK_CHATS = [
  { id: "c1", title: "how to use rust api for ai in tauri + react" },
  { id: "c2", title: "แก้บั๊ก sidebar rail mode" },
  { id: "c3", title: "ปรับ theme popup ให้เป็นสีม่วง" },
];

const MOCK_PROJECTS = [
  { id: "p1", title: "VEN HUB Desktop App" },
  { id: "p2", title: "Local LLM Runner" },
];

export default function SearchPopup({ isOpen, onClose, mode = "chat", onSelect }) {
  const [query, setQuery] = useState("");
  const [shouldRender, setShouldRender] = useState(isOpen);
  const [closing, setClosing] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setShouldRender(true);
      setClosing(false);
      setQuery("");
    } else if (shouldRender) {
      setClosing(true);
    }
  }, [isOpen]);

  const handleAnimationEnd = () => {
    if (closing) {
      setShouldRender(false);
      setClosing(false);
    }
  };

  const isChat = mode === "chat";
  const items = isChat ? MOCK_CHATS : MOCK_PROJECTS;
  const Icon = isChat ? MessageSquare : Folder;

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter((item) => item.title.toLowerCase().includes(q));
  }, [items, query]);

  if (!shouldRender) return null;

  return (
    <div
      className={`popup-overlay ${closing ? "is-closing" : ""}`}
      onClick={onClose}
      onAnimationEnd={handleAnimationEnd}
    >
      <div className="popup-modal search-popup" onClick={(e) => e.stopPropagation()}>
        <div className="popup-header">
          <span>{isChat ? "Search Chat" : "Search Project"}</span>
          <button className="btn-ico" onClick={onClose} aria-label="Close">
            <X size={18} />
          </button>
        </div>

        <div className="search-popup-input">
          <Search size={16} />
          <input
            autoFocus
            type="text"
            placeholder={isChat ? "ค้นหาแชท..." : "ค้นหาโปรเจกต์..."}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>

        <ul className="search-result-list">
          {filtered.length === 0 && <li className="popup-hint px-3 py-2">ไม่พบผลลัพธ์</li>}
          {filtered.map((item) => (
            <li key={item.id}>
              <button
                className="search-result-item"
                onClick={() => {
                  onSelect?.(item);
                  onClose();
                }}
              >
                <Icon size={15} />
                <span className="truncate">{item.title}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}