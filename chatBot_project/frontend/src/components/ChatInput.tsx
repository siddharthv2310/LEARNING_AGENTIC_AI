import { useState, type KeyboardEvent } from "react";
import { ArrowUp, Paperclip } from "lucide-react";

interface ChatInputProps {
  onSend: (message: string) => void;
  disabled?: boolean;
}

export default function ChatInput({
  onSend,
  disabled = false,
}: ChatInputProps) {
  const [input, setInput] = useState("");

  const handleSend = () => {
    const message = input.trim();

    if (!message || disabled) return;

    onSend(message);
    setInput("");
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="mx-auto w-full max-w-3xl px-4 pb-3 pt-2 sm:px-5 sm:pb-5">
      <div className="flex items-end gap-3 rounded-2xl border border-white/10 bg-[#1b1c25] p-3 shadow-xl shadow-black/10 transition focus-within:border-violet-500/50">
        <button
          disabled
          title="File upload will be implemented next"
          className="mb-1 rounded-lg p-2 text-gray-500 opacity-60"
        >
          <Paperclip size={19} />
        </button>

        <textarea
          value={input}
          onChange={(event) => setInput(event.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Message Neura..."
          rows={1}
          disabled={disabled}
          className="max-h-36 min-h-10 flex-1 resize-y bg-transparent py-2 text-sm leading-6 text-white outline-none placeholder:text-gray-500 disabled:opacity-50"
        />

        <button
          onClick={handleSend}
          disabled={!input.trim() || disabled}
          aria-label="Send message"
          className="mb-0.5 grid size-9 shrink-0 place-items-center rounded-xl bg-violet-600 text-white transition hover:bg-violet-500 disabled:cursor-not-allowed disabled:opacity-40"
        >
          <ArrowUp size={19} />
        </button>
      </div>

      <p className="mt-3 text-center text-[10px] text-gray-600">
        Neura can make mistakes. Verify important information.
      </p>
    </div>
  );
}