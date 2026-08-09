import { useRef, useEffect } from "react";
import { Plus, Mic, ArrowUp } from "lucide-react";

const MODEL_OPTIONS = [
  { value: "local", label: "Local Model" },
  { value: "none", label: "None" },
];

export default function ChatBox({
  value,
  onChange,
  onSubmit,
  loading = false,
  placeholder = "Ask Anything...",
}) {
  const textareaRef = useRef(null);

  // autosize ตามเนื้อหา (สูงสุด 120px)
  useEffect(() => {
    const el = textareaRef.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = Math.min(el.scrollHeight, 75) + "px";
  }, [value]);

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      onSubmit();
    }
  };

  return (
    <div className="chat-box">
      <textarea
        ref={textareaRef}
        rows={1}
        value={value}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
        onKeyDown={handleKeyDown}
      />

      <div className="row">
        <button className="btn-ico" type="button" aria-label="Attach file">
          <Plus size={20} />
        </button>

        <div className="right">
          <select defaultValue="" onChange={() => {}}>
            <option value="" disabled hidden>
              Select Model
            </option>
            {MODEL_OPTIONS.map((m) => (
              <option key={m.value} value={m.value}>
                {m.label}
              </option>
            ))}
          </select>
          <button className="btn-ico" type="button" aria-label="Voice input">
            <Mic size={20} />
          </button>
          <button
            className="btn-ico"
            type="button"
            onClick={onSubmit}
            disabled={!value.trim() || loading}
            aria-label="Send message"
          >
            <ArrowUp size={20} />
          </button>
        </div>
      </div>
    </div>
  );
}