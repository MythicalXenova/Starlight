import { useState, useEffect } from "react";

import Sidebar from "./components/layout/sidebar";
import Header from "./components/layout/head";
import Body from "./components/layout/body";
import Footer from "./components/layout/foot";

import "./App.css";

function App() {
  const [sidebarOpen, setSidebarOpen] = useState(
    () => typeof window === "undefined" || window.innerWidth >= 768
  );

  useEffect(() => {
    const handleResize = () => {
      setSidebarOpen(window.innerWidth >= 900);
    };

    window.addEventListener("resize", handleResize);

    // cleanup ตอน component ถูกทำลาย
    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  const [chatResetKey, setChatResetKey] = useState(0);
  
  return (
    <div className="layout">
      <Sidebar
        isOpen={sidebarOpen}
        onToggle={() => setSidebarOpen((v) => !v)}
        onNewChat={() => setChatResetKey((k) => k + 1)}
      />
      <div className="main-content">
        <Header />
        <Body resetKey={chatResetKey} />
        <Footer />
      </div>
    </div>
  );
}

export default App;