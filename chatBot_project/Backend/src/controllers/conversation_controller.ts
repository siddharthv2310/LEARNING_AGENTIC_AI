import type { Request, Response } from "express";

import {
  createConversation,
  getUserConversations,
  getConversationMessages,
  updateConversationTitle,
  deleteConversation,
} from "../services/conversation_services.js";

import { AppError } from "../utils/appError.js";

export const createConversationController = async (
  req: Request,
  res: Response
) => {
  const userId = req.userId;

  if (!userId) {
    throw new AppError(401, "Unauthorized");
  }

  const conversation = await createConversation(
    userId,
    req.body.title
  );

  res.status(201).json({
    success: true,
    message: "Conversation created successfully",
    conversation,
  });
};

export const getConversationsController = async (
  req: Request,
  res: Response
) => {
  const userId = req.userId;

  if (!userId) {
    throw new AppError(401, "Unauthorized");
  }

  const conversations = await getUserConversations(userId);

  res.status(200).json({
    success: true,
    conversations,
  });
};

export const getMessagesController = async (
  req: Request,
  res: Response
) => {
  const userId = req.userId;

  if (!userId) {
    throw new AppError(401, "Unauthorized");
  }

  const messages = await getConversationMessages(
    userId,
    req.params.conversationId as string
  );

  res.status(200).json({
    success: true,
    messages,
  });
};

export const updateConversationController = async (
  req: Request,
  res: Response
) => {
  const userId = req.userId;

  if (!userId) {
    throw new AppError(401, "Unauthorized");
  }

  const conversation = await updateConversationTitle(
    userId,
    req.params.conversationId as string,
    req.body.title
  );

  res.status(200).json({
    success: true,
    message: "Conversation updated successfully",
    conversation,
  });
};

export const deleteConversationController = async (
  req: Request,
  res: Response
) => {
  const userId = req.userId;

  if (!userId) {
    throw new AppError(401, "Unauthorized");
  }

  await deleteConversation(
    userId,
    req.params.conversationId as string
  );

  res.status(200).json({
    success: true,
    message: "Conversation deleted successfully",
  });
};