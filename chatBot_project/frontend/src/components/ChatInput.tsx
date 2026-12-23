import { useState } from "react";
import { ArrowUp, Paperclip } from "lucide-react";

interface ChatInputProps {
  onSend: (message: string) => void;
  disabled?: boolean;
}

const ChatInput = ({ onSend, disabled = false }: ChatInputProps) => {
  const [input, setInput] = useState("");

  const handleSend = () => {
    const message = input.trim();

    if (!message || disabled) return;

    onSend(message);
    setInput("");
  };

  return (
    <div className="composer-wrapper">
      <div className="composer">
        <button className="composer-icon" aria-label="Attach file">
          <Paperclip size={19} />
        </button>

        <textarea
          value={input}
          onChange={(event) => setInput(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === "Enter" && !event.shiftKey) {
              event.preventDefault();
              handleSend();
            }
          }}
          placeholder="Message Neura..."
          rows={1}
          disabled={disabled}
        />

        <button
          className="send-button"
          onClick={handleSend}
          disabled={!input.trim() || disabled}
          aria-label="Send message"
        >
          <ArrowUp size={19} />
        </button>
      </div>

      <p className="composer-hint">
        Neura can make mistakes. Verify important information.
      </p>
    </div>
  );
};

export default ChatInput;