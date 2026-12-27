import { prisma } from "../config/database.js";
import { AppError } from "../utils/appError.js";
import { generateAIResponse } from "./ai_services.js";

interface SendMessageInput {
  userId: string;
  conversationId: string;
  content: string;
}

export const sendMessage = async ({
  userId,
  conversationId,
  content,
}: SendMessageInput) => {
  // 1. Verify conversation ownership
  const conversation = await prisma.conversation.findFirst({
    where: {
      id: conversationId,
      userId,
    },
    select: {
      id: true,
      title: true,
      messages: {
        select: { id: true },
        take: 1,
      },
    },
  });

  if (!conversation) {
    throw new AppError(404, "Conversation not found");
  }

  // 2. Save user message
  const userMessage = await prisma.message.create({
    data: {
      conversationId,
      role: "USER",
      content,
    },
    select: {
      id: true,
      role: true,
      content: true,
      createdAt: true,
    },
  });

  // 3. Update conversation activity and generate title
  const isFirstMessage = conversation.messages.length === 0;

  const generatedTitle = content
    .split(/\s+/)
    .slice(0, 7)
    .join(" ")
    .slice(0, 200);

  await prisma.conversation.update({
    where: { id: conversationId },
    data: {
      updatedAt: new Date(),
      ...(isFirstMessage && conversation.title === "New chat"
        ? { title: generatedTitle }
        : {}),
    },
  });

  // 4. Generate response using Python + LangGraph
  const aiReply = await generateAIResponse(content, conversationId);

  // 5. Save assistant message
  const assistantMessage = await prisma.message.create({
    data: {
      conversationId,
      role: "ASSISTANT",
      content: aiReply,
    },
    select: {
      id: true,
      role: true,
      content: true,
      createdAt: true,
    },
  });

  // 6. Update conversation activity
  await prisma.conversation.update({
    where: { id: conversationId },
    data: { updatedAt: new Date() },
  });

  return {
    userMessage,
    assistantMessage,
  };
};