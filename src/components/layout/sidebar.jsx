import { useState } from "react";
import SettingPopup from "../popup/settingpopup";
import SearchPopup from "../popup/searchpopup";

import {
  Menu,
  CirclePlus,
  Search,
  Folder,
  EllipsisVertical,
  Settings,
  Globe,
  Bug,
  User,
} from "lucide-react";

function SideButton({ icon, label, collapsed, ...props }) {
  return (
    <button className={`btn-side ${collapsed ? "is-rail" : ""}`} title={collapsed ? label : undefined} {...props}>
      {icon}
      {!collapsed && <span className="truncate">{label}</span>}
    </button>
  );
}

export default function Sidebar({ isOpen, onToggle, onNewChat }) {
  const collapsed = !isOpen;
 
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [searchChatOpen, setSearchChatOpen] = useState(false);
  const [searchProjectOpen, setSearchProjectOpen] = useState(false);

  return (
    <div
      className="side-bar is-mobile-overlay"
      style={{ width: isOpen ? "var(--sidebar-w)" : "var(--sidebar-w-collapsed)" }}
    >
      <div className="side-inner">
        <div className={`side-head ${collapsed ? "is-rail" : ""}`}>
          <div className={`side-head-top ${collapsed ? "is-rail" : ""}`}>
            {!collapsed && (
              <div className="side-logo mb-0">
                <span className="logo-star"></span>
                STARLIGHT
              </div>
            )}

            <button
              className="btn-ico"
              onClick={onToggle}
              title={collapsed ? "Expand sidebar" : "Collapse sidebar"}
              aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
            >
              <Menu size={16} />
            </button>
          </div>
            <SideButton
              icon={<CirclePlus size={16} />}
              label="New Chat"
              collapsed={collapsed}
              onClick={onNewChat}
            />
            <SideButton
              icon={<Search size={16} />}
              label="Search Chat"
              collapsed={collapsed}
              onClick={() => setSearchChatOpen(true)}
            />
            <SideButton
              icon={<Folder size={16} />}
              label="Search Project"
              collapsed={collapsed}
              onClick={() => setSearchProjectOpen(true)}
            />
        </div>

        {/* คงคอนเทนเนอร์นี้ไว้เสมอ (flex-1) เพื่อดันปุ่มด้านล่างให้ชิดขอบล่างตลอด แม้ตอนยุบจะไม่มีลิสต์ให้แสดง */}
        <div className="side-body">
          {!collapsed && (
            <>
              <div className="row">
                <div className="box">
                  <button>Recents</button>
                  <div className="right">
                    <button>
                      <EllipsisVertical size={16} />
                    </button>
                  </div>
                </div>
              </div>
              <ul>
                <li className="history-card">
                  <div className="row">
                    <button>how to use rust api for ai in tauri + react</button>
                  </div>
                  <button className="icon">
                    <EllipsisVertical size={13} />
                  </button>
                </li>
              </ul>
            </>
          )}
        </div>

        <div className={`side-foot ${collapsed ? "is-rail" : ""}`}>
          <SideButton
            icon={<Settings size={16} />}
            label="Settings"
            collapsed={collapsed}
            onClick={() => setSettingsOpen(true)}
          />
          <SideButton icon={<Globe size={16} />} label="Language" collapsed={collapsed} />
          <SideButton icon={<Bug size={16} />} label="Debugger" collapsed={collapsed} />
          <SideButton icon={<User size={16} />} label="Profile" collapsed={collapsed} />
        </div>
      </div>
      <SearchPopup
        isOpen={searchChatOpen}
        onClose={() => setSearchChatOpen(false)}
        mode="chat"
        onSelect={(chat) => {
          // TODO: โหลดข้อความของแชทที่เลือกเข้ามาแสดงจริง
          console.log("open chat:", chat);
        }}
      />
      <SearchPopup
        isOpen={searchProjectOpen}
        onClose={() => setSearchProjectOpen(false)}
        mode="project"
        onSelect={(project) => {
          // TODO: สลับไปยังโปรเจกต์ที่เลือกจริง
          console.log("open project:", project);
        }}
      />
      <SettingPopup isOpen={settingsOpen} onClose={() => setSettingsOpen(false)} />
    </div>
  );
}