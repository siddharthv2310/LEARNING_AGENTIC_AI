import { useRef, useState, type KeyboardEvent } from "react";
import { ArrowUp, Paperclip, X, FileText, Image } from "lucide-react";

interface ChatInputProps {
  onSend: (message: string) => void;
  disabled?: boolean;
}

interface SelectedFile {
  id: string;
  file: File;
}

const MAX_FILE_SIZE = 10 * 1024 * 1024;
const MAX_FILES = 5;

export default function ChatInput({
  onSend,
  disabled = false,
}: ChatInputProps) {
  const [input, setInput] = useState("");
  const [files, setFiles] = useState<SelectedFile[]>([]);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileSelection = (selectedFiles: FileList | null) => {
    if (!selectedFiles) return;

    const validFiles: SelectedFile[] = [];

    for (const file of Array.from(selectedFiles)) {
      if (file.size > MAX_FILE_SIZE) {
        alert(`${file.name} exceeds the 10 MB limit.`);
        continue;
      }

      validFiles.push({
        id: crypto.randomUUID(),
        file,
      });
    }

    setFiles((previous) =>
      [...previous, ...validFiles].slice(0, MAX_FILES)
    );
  };

  const removeFile = (id: string) => {
    setFiles((previous) => previous.filter((item) => item.id !== id));
  };

  const handleSend = () => {
    const message = input.trim();

    if ((!message && files.length === 0) || disabled) return;

    if (files.length > 0) {
      // File upload API will be integrated in the next backend phase.
      alert("File upload UI is ready. Backend upload integration is pending.");
      return;
    }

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
      {files.length > 0 && (
        <div className="mb-3 flex flex-wrap gap-2">
          {files.map(({ id, file }) => (
            <div
              key={id}
              className="flex max-w-full items-center gap-2 rounded-xl border border-white/10 bg-[#1b1c25] px-3 py-2"
            >
              {file.type.startsWith("image/") ? (
                <Image size={16} className="shrink-0 text-violet-400" />
              ) : (
                <FileText size={16} className="shrink-0 text-violet-400" />
              )}

              <span className="max-w-36 truncate text-xs text-gray-300">
                {file.name}
              </span>

              <button
                type="button"
                onClick={() => removeFile(id)}
                aria-label={`Remove ${file.name}`}
                className="text-gray-500 hover:text-red-400"
              >
                <X size={14} />
              </button>
            </div>
          ))}
        </div>
      )}

      <div className="flex items-end gap-3 rounded-2xl border border-white/10 bg-[#1b1c25] p-3 transition focus-within:border-violet-500/50">
        <input
          ref={fileInputRef}
          type="file"
          multiple
          accept=".pdf,.txt,.doc,.docx,.csv,.json,.png,.jpg,.jpeg,.webp"
          className="hidden"
          onChange={(event) => {
            handleFileSelection(event.target.files);
            event.target.value = "";
          }}
        />

        <button
          type="button"
          onClick={() => fileInputRef.current?.click()}
          disabled={disabled || files.length >= MAX_FILES}
          aria-label="Attach files"
          className="mb-1 rounded-lg p-2 text-gray-400 hover:bg-white/5 hover:text-white disabled:opacity-40"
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
          className="max-h-36 min-h-10 flex-1 resize-y bg-transparent py-2 text-sm leading-6 text-white outline-none placeholder:text-gray-500"
        />

        <button
          type="button"
          onClick={handleSend}
          disabled={(!input.trim() && files.length === 0) || disabled}
          aria-label="Send message"
          className="mb-0.5 grid size-9 shrink-0 place-items-center rounded-xl bg-violet-600 text-white transition hover:bg-violet-500 disabled:opacity-40"
        >
          <ArrowUp size={19} />
        </button>
      </div>

      <p className="mt-3 text-center text-[10px] text-gray-600">
        Maximum 5 files · 10 MB per file · Backend upload integration pending.
      </p>
    </div>
  );
}