import { useEffect, useState } from "react";
import Sidebar from "./components/Sidebar";
import ChatHeader from "./components/ChatHeader";
import ChatMessage from "./components/ChatMessage";
import ChatInput from "./components/ChatInput";
import WelcomeScreen from "./components/WelcomeScreen";
import type { Conversation, Message } from "./types/chat";

const STORAGE_KEY = "neura_conversations";

function createConversation(): Conversation {
  return {
    id: crypto.randomUUID(),
    title: "New chat",
    messages: [],
    updatedAt: new Date().toISOString(),
  };
}

function createMessage(
  role: Message["role"],
  content: string
): Message {
  return {
    id: crypto.randomUUID(),
    role,
    content,
    createdAt: new Date().toISOString(),
  };
}

export default function App() {
  const [conversations, setConversations] = useState<Conversation[]>(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      return stored ? (JSON.parse(stored) as Conversation[]) : [];
    } catch {
      return [];
    }
  });

  const [activeId, setActiveId] = useState<string | null>(
    () => conversations[0]?.id ?? null
  );

  const [isLoading, setIsLoading] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const activeConversation = conversations.find(
    (conversation) => conversation.id === activeId
  );

  const messages = activeConversation?.messages ?? [];

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(conversations));
  }, [conversations]);

  const handleNewChat = () => {
    const conversation = createConversation();

    setConversations((previous) => [conversation, ...previous]);
    setActiveId(conversation.id);
    setSidebarOpen(false);
  };

  const handleDeleteChat = (id: string) => {
    setConversations((previous) => {
      const updated = previous.filter((item) => item.id !== id);

      if (activeId === id) {
        setActiveId(updated[0]?.id ?? null);
      }

      return updated;
    });
  };

  const handleSendMessage = async (content: string) => {
    if (isLoading) return;

    let conversationId = activeId;

    if (!conversationId || !activeConversation) {
      const newConversation = createConversation();
      conversationId = newConversation.id;

      setConversations((previous) => [newConversation, ...previous]);
      setActiveId(conversationId);
    }

    const userMessage = createMessage("user", content);

    setConversations((previous) =>
      previous.map((conversation) => {
        if (conversation.id !== conversationId) return conversation;

        return {
          ...conversation,
          title:
            conversation.messages.length === 0
              ? content.slice(0, 40) + (content.length > 40 ? "..." : "")
              : conversation.title,
          messages: [...conversation.messages, userMessage],
          updatedAt: new Date().toISOString(),
        };
      })
    );

    setIsLoading(true);

    try {
      // Temporary mock response. Replace with the real API integration.
      await new Promise((resolve) => setTimeout(resolve, 800));

      const assistantMessage = createMessage(
        "assistant",
        `I'm Neura, your AI assistant.

Your message was:

> ${content}

The frontend is working. We'll connect this conversation to our Gemini and LangGraph backend in the next integration phase.`
      );

      setConversations((previous) =>
        previous.map((conversation) =>
          conversation.id === conversationId
            ? {
                ...conversation,
                messages: [...conversation.messages, assistantMessage],
                updatedAt: new Date().toISOString(),
              }
            : conversation
        )
      );
    } finally {
      setIsLoading(false);
    }
  };

  const handleSuggestion = (prompt: string) => {
    void handleSendMessage(prompt);
  };

  return (
    <div className="flex h-dvh overflow-hidden bg-[#101116] text-white">
      <Sidebar
        conversations={conversations}
        activeId={activeId}
        onNewChat={handleNewChat}
        onSelectChat={setActiveId}
        onDeleteChat={handleDeleteChat}
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      <main className="flex min-w-0 flex-1 flex-col">
        <ChatHeader
          onOpenSidebar={() => setSidebarOpen(true)}
          title={activeConversation?.title ?? "AI Assistant"}
        />

        <div className="flex min-h-0 flex-1 flex-col overflow-y-auto">
          {messages.length === 0 ? (
            <WelcomeScreen onSuggestion={handleSuggestion} />
          ) : (
            <div className="mx-auto w-full max-w-3xl flex-1 space-y-8 px-4 py-8 sm:px-5">
              {messages.map((message) => (
                <ChatMessage key={message.id} message={message} />
              ))}

              {isLoading && (
                <div className="flex items-center gap-3 pl-12 text-sm text-gray-400">
                  <div className="flex gap-1">
                    <span className="size-1.5 animate-bounce rounded-full bg-violet-400" />
                    <span className="size-1.5 animate-bounce rounded-full bg-violet-400 [animation-delay:150ms]" />
                    <span className="size-1.5 animate-bounce rounded-full bg-violet-400 [animation-delay:300ms]" />
                  </div>
                  Neura is thinking...
                </div>
              )}
            </div>
          )}
        </div>

        <ChatInput onSend={handleSendMessage} disabled={isLoading} />
      </main>
    </div>
  );
}