import { Bot, User, Copy } from "lucide-react";
import type { Message } from "../types/chat";

interface MessageBubbleProps {
  message: Message;
}

const MessageBubble = ({ message }: MessageBubbleProps) => {
  const isUser = message.role === "user";

  const copyMessage = async () => {
    await navigator.clipboard.writeText(message.content);
  };

  return (
    <div className={`message-row ${isUser ? "user-row" : "assistant-row"}`}>
      <div className={`message-avatar ${isUser ? "user-avatar" : ""}`}>
        {isUser ? <User size={17} /> : <Bot size={18} />}
      </div>

      <div className="message-content">
        <div className="message-author">
          {isUser ? "You" : "Neura"}
        </div>

        <div className="message-text">{message.content}</div>

        {!isUser && (
          <button
            className="message-copy"
            onClick={copyMessage}
            aria-label="Copy message"
          >
            <Copy size={14} />
            Copy
          </button>
        )}
      </div>
    </div>
  );
};

export default MessageBubble;