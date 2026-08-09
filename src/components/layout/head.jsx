import { ChevronRight } from "lucide-react";

export default function Header() {
  return (
    <div className="main-head">
      <div className="start">
        <ChevronRight size={20} />
        <button className="truncate">Project</button> /{" "}
        <button className="truncate">Chat</button>
      </div>

      <div>
        <a href="#DEBUG" className="btn">
          DEBUG
        </a>
      </div>
    </div>
  );
}