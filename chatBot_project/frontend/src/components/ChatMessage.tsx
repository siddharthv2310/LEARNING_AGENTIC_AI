import { useState } from "react";
import { Bot, Check, Copy, User } from "lucide-react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { oneDark } from "react-syntax-highlighter/dist/esm/styles/prism";
import type { Components } from "react-markdown";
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

  const markdownComponents: Components = {
    code({ className, children, ...props }) {
      const match = /language-(\w+)/.exec(className || "");
      const code = String(children).replace(/\n$/, "");

      if (match) {
        return (
          <div className="my-4 overflow-hidden rounded-xl border border-white/10">
            <div className="flex items-center justify-between border-b border-white/10 bg-[#20212b] px-4 py-2">
              <span className="text-xs text-gray-400">
                {match[1]}
              </span>

              <button
                onClick={() => navigator.clipboard.writeText(code)}
                className="flex items-center gap-1.5 text-xs text-gray-400 hover:text-white"
              >
                <Copy size={13} />
                Copy code
              </button>
            </div>

            <SyntaxHighlighter
              style={oneDark}
              language={match[1]}
              PreTag="div"
              customStyle={{
                margin: 0,
                padding: "16px",
                background: "#171820",
                fontSize: "12px",
                lineHeight: "1.7",
              }}
              wrapLongLines
            >
              {code}
            </SyntaxHighlighter>
          </div>
        );
      }

      return (
        <code
          className="rounded-md bg-white/10 px-1.5 py-0.5 font-mono text-[0.85em] text-violet-300"
          {...props}
        >
          {children}
        </code>
      );
    },
    pre({ children }) {
      return <>{children}</>;
    },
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

        <div className="text-sm leading-7 text-gray-300">
          {isUser ? (
            <div className="whitespace-pre-wrap">{message.content}</div>
          ) : (
            <div className="prose prose-invert max-w-none prose-p:my-2 prose-headings:mb-3 prose-headings:mt-5 prose-strong:text-white prose-li:my-1 prose-a:text-violet-400">
              <ReactMarkdown
                remarkPlugins={[remarkGfm]}
                components={markdownComponents}
              >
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
            {copied ? "Copied" : "Copy response"}
          </button>
        )}
      </div>
    </div>
  );
}