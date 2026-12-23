import {
  Plus,
  MessageSquare,
  Search,
  Settings,
  PanelLeftClose,
  Bot,
} from "lucide-react";

interface SidebarProps {
  onNewChat: () => void;
}

const Sidebar = ({ onNewChat }: SidebarProps) => {
  const recentChats = [
    "Understanding LangGraph",
    "Explain RAG architecture",
    "Python API integration",
    "Transformer architecture",
  ];

  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <div className="brand">
          <div className="brand-icon">
            <Bot size={22} />
          </div>
          <span>Neura</span>
        </div>

        <button className="icon-button" aria-label="Close sidebar">
          <PanelLeftClose size={19} />
        </button>
      </div>

      <button className="new-chat-button" onClick={onNewChat}>
        <Plus size={18} />
        <span>New chat</span>
      </button>

      <button className="sidebar-action">
        <Search size={17} />
        Search chats
      </button>

      <div className="sidebar-section">
        <p className="section-label">RECENT</p>

        <div className="chat-history">
          {recentChats.map((chat) => (
            <button className="history-item" key={chat}>
              <MessageSquare size={16} />
              <span>{chat}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="sidebar-footer">
        <button className="sidebar-action">
          <Settings size={18} />
          Settings
        </button>

        <div className="user-profile">
          <div className="avatar">S</div>
          <div className="user-details">
            <span className="user-name">My Account</span>
            <span className="user-plan">Free plan</span>
          </div>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;