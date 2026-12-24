import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Conversation, Message } from "../types/chat";

interface ChatStore {
  conversations: Conversation[];
  activeId: string | null;
  isLoading: boolean;

  createConversation: () => string;
  selectConversation: (id: string) => void;
  deleteConversation: (id: string) => void;
  addUserMessage: (content: string) => string;
  addAssistantMessage: (content: string, conversationId: string) => void;
  setLoading: (loading: boolean) => void;
}

const createMessage = (
  role: Message["role"],
  content: string
): Message => ({
  id: crypto.randomUUID(),
  role,
  content,
  createdAt: new Date().toISOString(),
});

export const useChatStore = create<ChatStore>()(
  persist(
    (set, get) => ({
      conversations: [],
      activeId: null,
      isLoading: false,

      createConversation: () => {
        const conversation: Conversation = {
          id: crypto.randomUUID(),
          title: "New chat",
          messages: [],
          updatedAt: new Date().toISOString(),
        };

        set((state) => ({
          conversations: [conversation, ...state.conversations],
          activeId: conversation.id,
        }));

        return conversation.id;
      },

      selectConversation: (id) => {
        set({ activeId: id });
      },

      deleteConversation: (id) => {
        set((state) => {
          const conversations = state.conversations.filter(
            (conversation) => conversation.id !== id
          );

          return {
            conversations,
            activeId:
              state.activeId === id
                ? conversations[0]?.id ?? null
                : state.activeId,
          };
        });
      },

      addUserMessage: (content) => {
        let conversationId = get().activeId;

        if (
          !conversationId ||
          !get().conversations.some((item) => item.id === conversationId)
        ) {
          conversationId = get().createConversation();
        }

        const message = createMessage("user", content);
        const currentId = conversationId;

        set((state) => ({
          conversations: state.conversations.map((conversation) =>
            conversation.id === currentId
              ? {
                  ...conversation,
                  title:
                    conversation.messages.length === 0
                      ? content.slice(0, 40) +
                        (content.length > 40 ? "..." : "")
                      : conversation.title,
                  messages: [...conversation.messages, message],
                  updatedAt: new Date().toISOString(),
                }
              : conversation
          ),
        }));

        return currentId;
      },

      addAssistantMessage: (content, conversationId) => {
        const message = createMessage("assistant", content);

        set((state) => ({
          conversations: state.conversations.map((conversation) =>
            conversation.id === conversationId
              ? {
                  ...conversation,
                  messages: [...conversation.messages, message],
                  updatedAt: new Date().toISOString(),
                }
              : conversation
          ),
        }));
      },

      setLoading: (isLoading) => set({ isLoading }),
    }),
    {
      name: "neura-chat-storage",
      partialize: (state) => ({
        conversations: state.conversations,
        activeId: state.activeId,
      }),
    }
  )
);