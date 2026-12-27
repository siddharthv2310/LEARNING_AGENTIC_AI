import {
  Bot,
  Plus,
  Search,
  MessageSquare,
  Settings,
  PanelLeftClose,
  Trash2,
  X,
} from "lucide-react";
import type { Conversation } from "../types/chat";

import LogoutButton from "./LogoutButton";

interface SidebarProps {
  conversations: Conversation[];
  activeId: string | null;
  onNewChat: () => void;
  onSelectChat: (id: string) => void;
  onDeleteChat: (id: string) => void;
  isOpen: boolean;
  onClose: () => void;
}

export default function Sidebar({
  conversations,
  activeId,
  onNewChat,
  onSelectChat,
  onDeleteChat,
  isOpen,
  onClose,
}: SidebarProps) {
  return (
    <>
      {isOpen && (
        <button
          aria-label="Close sidebar overlay"
          onClick={onClose}
          className="fixed inset-0 z-30 bg-black/60 lg:hidden"
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-40 flex w-[280px] flex-col border-r border-white/10 bg-[#171820] transition-transform duration-200 lg:static lg:translate-x-0 ${isOpen ? "translate-x-0" : "-translate-x-full"
          }`}
      >
        <div className="flex h-[72px] items-center justify-between px-5">
          <div className="flex items-center gap-3">
            <div className="grid size-9 place-items-center rounded-xl bg-violet-600">
              <Bot size={21} className="text-white" />
            </div>
            <span className="text-lg font-bold tracking-tight text-white">
              Neura
            </span>
          </div>

          <button
            onClick={onClose}
            className="rounded-lg p-2 text-gray-400 hover:bg-white/10 hover:text-white"
            aria-label="Close sidebar"
          >
            <X size={19} className="lg:hidden" />
            <PanelLeftClose size={19} className="hidden lg:block" />
          </button>
        </div>

        <div className="px-4 pt-3">
          <button
            onClick={onNewChat}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-violet-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-violet-500"
          >
            <Plus size={18} />
            New chat
          </button>

          <button className="mt-3 flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm text-gray-400 transition hover:bg-white/5 hover:text-white">
            <Search size={17} />
            Search conversations
          </button>
        </div>

        <div className="mt-8 flex-1 overflow-y-auto px-4">
          <div className="mb-3 px-2 text-[11px] font-semibold uppercase tracking-widest text-gray-500">
            Recent conversations
          </div>

          <div className="space-y-1">
            {conversations.length === 0 && (
              <p className="px-2 py-4 text-xs text-gray-500">
                Your conversations will appear here.
              </p>
            )}

            {conversations.map((conversation) => (
              <div
                key={conversation.id}
                className={`group flex items-center gap-2 rounded-lg ${activeId === conversation.id
                    ? "bg-white/10 text-white"
                    : "text-gray-400 hover:bg-white/5 hover:text-white"
                  }`}
              >
                <button
                  onClick={() => {
                    onSelectChat(conversation.id);
                    onClose();
                  }}
                  className="flex min-w-0 flex-1 items-center gap-3 px-3 py-3 text-left text-sm"
                >
                  <MessageSquare size={16} className="shrink-0" />
                  <span className="truncate">{conversation.title}</span>
                </button>

                <button
                  onClick={() => onDeleteChat(conversation.id)}
                  aria-label={`Delete ${conversation.title}`}
                  className="mr-2 rounded p-1.5 text-gray-500 opacity-0 transition hover:bg-red-500/10 hover:text-red-400 group-hover:opacity-100 focus:opacity-100"
                >
                  <Trash2 size={14} />
                </button>
              </div>
            ))}
          </div>
        </div>

        <div className="border-t border-white/10 p-4">
          <button className="flex w-full items-center gap-3 rounded-lg px-3 py-3 text-sm text-gray-400 hover:bg-white/5 hover:text-white">
            <Settings size={18} />
            Settings
          </button>


          <div className="mt-3 flex items-center gap-3 rounded-xl bg-white/5 p-3">
            <div className="grid size-9 place-items-center rounded-full bg-violet-600/30 text-sm font-semibold text-violet-300">
              U
            </div>
            <div className="min-w-0">
              <p className="text-sm font-medium text-white">My Account</p>
              <p className="text-xs text-gray-500">Personal workspace</p>
            </div>
          </div>

          <div className="mt-3">
            <LogoutButton />
          </div>
        </div>
      </aside>
    </>
  );
}