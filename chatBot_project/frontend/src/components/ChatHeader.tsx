import { Menu, PanelLeft, Sparkles } from "lucide-react";

interface ChatHeaderProps {
  onOpenSidebar: () => void;
  title?: string;
}

export default function ChatHeader({
  onOpenSidebar,
  title = "AI Assistant",
}: ChatHeaderProps) {
  return (
    <header className="flex h-[72px] shrink-0 items-center justify-between border-b border-white/10 px-4 sm:px-7">
      <div className="flex items-center gap-3">
        <button
          onClick={onOpenSidebar}
          aria-label="Open sidebar"
          className="rounded-lg p-2 text-gray-400 hover:bg-white/10 hover:text-white"
        >
          <Menu size={21} />
        </button>

        <div>
          <h2 className="text-sm font-semibold text-white">{title}</h2>
          <div className="mt-1 flex items-center gap-2 text-xs text-gray-500">
            <span className="size-1.5 rounded-full bg-emerald-400" />
            Gemini AI
          </div>
        </div>
      </div>

      <div className="hidden items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-2 text-xs text-gray-400 sm:flex">
        <Sparkles size={14} className="text-violet-400" />
        AI Workspace
      </div>
    </header>
  );
}