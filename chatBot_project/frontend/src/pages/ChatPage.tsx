import Sidebar from "../components/Sidebar";
import ChatHeader from "../components/ChatHeader";
import ChatMessage from "../components/ChatMessage";
import ChatInput from "../components/ChatInput";
import WelcomeScreen from "../components/WelcomeScreen";
import { useChatStore } from "../store/ChatStore";
import { useState } from "react";
import { useAutoScroll } from "../hooks/AutoScroll";

export default function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const conversations = useChatStore((state) => state.conversations);
  const activeId = useChatStore((state) => state.activeId);
  const isLoading = useChatStore((state) => state.isLoading);

  const createConversation = useChatStore(
    (state) => state.createConversation
  );
  const selectConversation = useChatStore(
    (state) => state.selectConversation
  );
  const deleteConversation = useChatStore(
    (state) => state.deleteConversation
  );
  const addUserMessage = useChatStore((state) => state.addUserMessage);
  const addAssistantMessage = useChatStore(
    (state) => state.addAssistantMessage
  );
  const setLoading = useChatStore((state) => state.setLoading);

  const activeConversation = conversations.find(
    (conversation) => conversation.id === activeId
  );

  const messages = activeConversation?.messages ?? [];

  const messagesContainerRef = useAutoScroll(messages);

  const handleSendMessage = async (content: string) => {
    if (isLoading || !content.trim()) return;

    const conversationId = addUserMessage(content);

    setLoading(true);

    try {
      // Temporary mock response. Replace with the backend API.
      await new Promise((resolve) => setTimeout(resolve, 800));

      addAssistantMessage(
        `I'm Neura, your AI assistant.

You asked:

> ${content}

Our next integration step will connect this conversation to Gemini through LangGraph.`,
        conversationId
      );
    } catch (error) {
      console.error("Failed to generate response:", error);
      addAssistantMessage(
        "Something went wrong while generating the response. Please try again.",
        conversationId
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex h-dvh overflow-hidden bg-[#101116] text-white">
      <Sidebar
        conversations={conversations}
        activeId={activeId}
        onNewChat={() => {
          createConversation();
          setSidebarOpen(false);
        }}
        onSelectChat={(id) => {
          selectConversation(id);
          setSidebarOpen(false);
        }}
        onDeleteChat={deleteConversation}
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      <main className="flex min-w-0 flex-1 flex-col">
        <ChatHeader
          onOpenSidebar={() => setSidebarOpen(true)}
          title={activeConversation?.title ?? "AI Assistant"}
        />

        <div
          ref={messagesContainerRef}
          className="flex min-h-0 flex-1 flex-col overflow-y-auto"
        >
          {messages.length === 0 ? (
            <WelcomeScreen onSuggestion={handleSendMessage} />
          ) : (
            <div className="mx-auto w-full max-w-3xl flex-1 space-y-8 px-4 py-8 sm:px-5">
              {messages.map((message) => (
                <ChatMessage key={message.id} message={message} />
              ))}

              {isLoading && (
                <div className="flex items-center gap-3 pl-12 text-sm text-gray-400">
                  <div className="flex gap-1">
                    {[0, 1, 2].map((item) => (
                      <span
                        key={item}
                        className="size-1.5 animate-bounce rounded-full bg-violet-400"
                        style={{ animationDelay: `${item * 150}ms` }}
                      />
                    ))}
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