import { Bot, Check, Copy, User } from "lucide-react";
import { useState } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import type { Message } from "../types/chat";

interface ChatMessageProps {
  message: Message;
}

export default function ChatMessage({ message }: ChatMessageProps) {
  const isUser = message.role === "user";
  const [copied, setCopied] = useState(false);

  const copyMessage = async () => {
    try {
      await navigator.clipboard.writeText(message.content);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="group flex gap-3 sm:gap-4">
      <div
        className={`mt-1 grid size-9 shrink-0 place-items-center rounded-xl ${
          isUser
            ? "bg-blue-500/15 text-blue-300"
            : "bg-violet-500/15 text-violet-300"
        }`}
      >
        {isUser ? <User size={18} /> : <Bot size={19} />}
      </div>

      <div className="min-w-0 flex-1">
        <div className="mb-2 text-sm font-semibold text-white">
          {isUser ? "You" : "Neura"}
        </div>

        <div
          className={`text-sm leading-7 ${
            isUser ? "whitespace-pre-wrap text-gray-200" : "text-gray-300"
          }`}
        >
          {isUser ? (
            message.content
          ) : (
            <div className="prose prose-invert max-w-none prose-p:my-2 prose-headings:mb-3 prose-headings:mt-5 prose-code:text-violet-300 prose-pre:overflow-x-auto prose-pre:rounded-xl prose-pre:border prose-pre:border-white/10 prose-pre:bg-[#171820] prose-a:text-violet-400 prose-li:my-1 prose-strong:text-white">
              <ReactMarkdown remarkPlugins={[remarkGfm]}>
                {message.content}
              </ReactMarkdown>
            </div>
          )}
        </div>

        {!isUser && (
          <button
            onClick={copyMessage}
            className="mt-3 flex items-center gap-2 rounded-md py-1 text-xs text-gray-500 opacity-0 transition hover:text-white group-hover:opacity-100 focus:opacity-100"
          >
            {copied ? <Check size={14} /> : <Copy size={14} />}
            {copied ? "Copied" : "Copy"}
          </button>
        )}
      </div>
    </div>
  );
}