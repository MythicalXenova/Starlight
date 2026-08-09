import { useState, useEffect } from "react";
import {
  X,
  FolderOpen,
  HardDrive,
  Brain,
  Palette,
  ShieldCheck,
  Sparkles,
  Trash2,
  Plus,
} from "lucide-react";

const TABS = [
  { key: "storage", label: "Storage", icon: HardDrive },
  { key: "models", label: "Models", icon: Brain },
  { key: "appearance", label: "Appearance", icon: Palette },
  { key: "permissions", label: "Permissions", icon: ShieldCheck },
  { key: "skills", label: "Skills", icon: Sparkles },
];

const isWindows =
  typeof navigator !== "undefined" && navigator.userAgent.toLowerCase().includes("win");

const DEFAULT_STORAGE_PATH = isWindows
  ? "C:\\Users\\<user>\\AppData\\Roaming\\VenHub\\models"
  : "~/.local/share/venhub/models";

// เรียก native file/folder dialog ของ Tauri (ต้องติดตั้ง @tauri-apps/plugin-dialog
// และเปิด permission "dialog:default" ใน capabilities ก่อน)
async function browsePath({ directory = false, extensions } = {}) {
  try {
    const { open } = await import("@tauri-apps/plugin-dialog");
    const selected = await open({
      directory,
      multiple: false,
      filters: extensions ? [{ name: "Model File", extensions }] : undefined,
    });
    return typeof selected === "string" ? selected : null;
  } catch (err) {
    console.warn("Tauri dialog plugin ยังไม่พร้อมใช้งาน:", err);
    return null;
  }
}

function ToggleSwitch({ checked, onChange, label, description }) {
  return (
    <div className="toggle-row">
      <div className="toggle-text">
        <span className="toggle-label">{label}</span>
        {description && <span className="toggle-desc">{description}</span>}
      </div>
      <button
        type="button"
        className={`toggle-switch ${checked ? "is-on" : ""}`}
        role="switch"
        aria-checked={checked}
        onClick={() => onChange(!checked)}
      >
        <span className="toggle-thumb" />
      </button>
    </div>
  );
}

function PathField({ value, onChange, onBrowse, placeholder }) {
  return (
    <div className="path-field">
      <input
        type="text"
        value={value}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
      />
      <button type="button" className="btn-ico" onClick={onBrowse} aria-label="Browse">
        <FolderOpen size={18} />
      </button>
    </div>
  );
}

export default function SettingPopup({ isOpen, onClose }) {
  const [shouldRender, setShouldRender] = useState(isOpen);
  const [closing, setClosing] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setShouldRender(true);
      setClosing(false);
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

  const [activeTab, setActiveTab] = useState("storage");

  const [storagePath, setStoragePath] = useState("");
  const [models, setModels] = useState([]);
  const [pendingModelPath, setPendingModelPath] = useState("");

  const [theme, setTheme] = useState("dark");

  const [permissions, setPermissions] = useState({
    fileSystem: true,
    network: false,
    microphone: false,
  });

  const [skills, setSkills] = useState([
    { id: "web-search", name: "Web Search", enabled: true },
    { id: "code-exec", name: "Code Execution", enabled: false },
    { id: "file-analysis", name: "File Analysis", enabled: true },
  ]);

  if (!isOpen) return null;

  const handleAddModel = () => {
    const name = pendingModelPath.split(/[\\/]/).pop();
    if (!pendingModelPath || !name) return;
    setModels((prev) => [...prev, { id: crypto.randomUUID(), name, path: pendingModelPath }]);
    setPendingModelPath("");
  };

  return (
    <div className="popup-overlay" onClick={onClose}>
      <div className="popup-modal" onClick={(e) => e.stopPropagation()}>
        <div className="popup-header">
          <span>Settings</span>
          <button className="btn-ico" onClick={onClose} aria-label="Close">
            <X size={18} />
          </button>
        </div>

        <div className="popup-body">
          <div className="popup-tabs">
            {TABS.map(({ key, label, icon: Icon }) => (
              <button
                key={key}
                className={`popup-tab ${activeTab === key ? "active" : ""}`}
                onClick={() => setActiveTab(key)}
              >
                <Icon size={16} />
                {label}
              </button>
            ))}
          </div>

          <div className="popup-content">
            {activeTab === "storage" && (
              <section>
                <h3 className="popup-section-title">ที่เก็บไฟล์ (Storage Path)</h3>
                <p className="popup-hint">
                  รองรับทั้ง Windows และ Linux path — พิมพ์เองหรือกด Browse เพื่อเลือกโฟลเดอร์
                </p>
                <PathField
                  value={storagePath}
                  onChange={setStoragePath}
                  placeholder={DEFAULT_STORAGE_PATH}
                  onBrowse={async () => {
                    const path = await browsePath({ directory: true });
                    if (path) setStoragePath(path);
                  }}
                />
              </section>
            )}

            {activeTab === "models" && (
              <section>
                <h3 className="popup-section-title">Import AI Model (.gguf)</h3>
                <p className="popup-hint">เลือกไฟล์โมเดล .gguf ที่ต้องการเพิ่มเข้ามาในแอป</p>
                <PathField
                  value={pendingModelPath}
                  onChange={setPendingModelPath}
                  placeholder="path/to/model.gguf"
                  onBrowse={async () => {
                    const path = await browsePath({ extensions: ["gguf"] });
                    if (path) setPendingModelPath(path);
                  }}
                />
                <button className="btn popup-add-btn" onClick={handleAddModel}>
                  <Plus size={14} /> Add Model
                </button>

                <ul className="model-list">
                  {models.map((m) => (
                    <li key={m.id} className="model-row">
                      <span className="truncate">{m.name}</span>
                      <button
                        className="btn-ico"
                        onClick={() => setModels((prev) => prev.filter((x) => x.id !== m.id))}
                        aria-label="Remove model"
                      >
                        <Trash2 size={14} />
                      </button>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {activeTab === "appearance" && (
              <section>
                <h3 className="popup-section-title">Theme</h3>
                <div className="theme-picker">
                  <button
                    className={`theme-option ${theme === "dark" ? "active" : ""}`}
                    onClick={() => setTheme("dark")}
                  >
                    Dark
                  </button>
                  <button
                    className={`theme-option ${theme === "light" ? "active" : ""}`}
                    onClick={() => setTheme("light")}
                  >
                    Light
                  </button>
                </div>
              </section>
            )}

            {activeTab === "permissions" && (
              <section>
                <h3 className="popup-section-title">Permissions</h3>
                <ToggleSwitch
                  label="File System Access"
                  description="อนุญาตให้แอปอ่าน/เขียนไฟล์บนเครื่อง"
                  checked={permissions.fileSystem}
                  onChange={(v) => setPermissions((p) => ({ ...p, fileSystem: v }))}
                />
                <ToggleSwitch
                  label="Network Access"
                  description="อนุญาตให้เชื่อมต่ออินเทอร์เน็ต"
                  checked={permissions.network}
                  onChange={(v) => setPermissions((p) => ({ ...p, network: v }))}
                />
                <ToggleSwitch
                  label="Microphone"
                  description="อนุญาตใช้ไมโครโฟนสำหรับ voice input"
                  checked={permissions.microphone}
                  onChange={(v) => setPermissions((p) => ({ ...p, microphone: v }))}
                />
              </section>
            )}

            {activeTab === "skills" && (
              <section>
                <h3 className="popup-section-title">Skills</h3>
                {skills.map((s) => (
                  <ToggleSwitch
                    key={s.id}
                    label={s.name}
                    checked={s.enabled}
                    onChange={(v) =>
                      setSkills((prev) =>
                        prev.map((sk) => (sk.id === s.id ? { ...sk, enabled: v } : sk))
                      )
                    }
                  />
                ))}
              </section>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}