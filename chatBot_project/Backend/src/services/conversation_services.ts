import { prisma } from "../config/database.js";
import { AppError } from "../utils/appError.js";

export const createConversation = async (
  userId: string,
  title?: string
) => {
  return prisma.conversation.create({
    data: {
      userId,
      title: title || "New chat",
    },
    select: {
      id: true,
      title: true,
      createdAt: true,
      updatedAt: true,
    },
  });
};

export const getUserConversations = async (userId: string) => {
  return prisma.conversation.findMany({
    where: { userId },
    orderBy: { updatedAt: "desc" },
    select: {
      id: true,
      title: true,
      createdAt: true,
      updatedAt: true,
      _count: {
        select: {
          messages: true,
        },
      },
    },
  });
};

export const getConversationMessages = async (
  userId: string,
  conversationId: string
) => {
  const conversation = await prisma.conversation.findFirst({
    where: {
      id: conversationId,
      userId,
    },
    select: { id: true },
  });

  if (!conversation) {
    throw new AppError(404, "Conversation not found");
  }

  return prisma.message.findMany({
    where: { conversationId },
    orderBy: { createdAt: "asc" },
    select: {
      id: true,
      role: true,
      content: true,
      createdAt: true,
    },
  });
};

export const updateConversationTitle = async (
  userId: string,
  conversationId: string,
  title: string
) => {
  const result = await prisma.conversation.updateMany({
    where: {
      id: conversationId,
      userId,
    },
    data: { title },
  });

  if (result.count === 0) {
    throw new AppError(404, "Conversation not found");
  }

  return prisma.conversation.findUniqueOrThrow({
    where: { id: conversationId },
    select: {
      id: true,
      title: true,
      updatedAt: true,
    },
  });
};

export const deleteConversation = async (
  userId: string,
  conversationId: string
) => {
  const result = await prisma.conversation.deleteMany({
    where: {
      id: conversationId,
      userId,
    },
  });

  if (result.count === 0) {
    throw new AppError(404, "Conversation not found");
  }
};