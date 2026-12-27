import type { Request, Response } from "express";
import { sendMessage } from "../services/message_services.js";
import { AppError } from "../utils/appError.js";

export const sendMessageController = async (
  req: Request,
  res: Response
) => {
  const userId = req.userId;

  if (!userId) {
    throw new AppError(401, "Unauthorized");
  }

  const { conversationId } = req.params;
  const { content } = req.body;

  const result = await sendMessage({
    userId,
    conversationId: conversationId as string,
    content,
  });

  res.status(201).json({
    success: true,
    message: "Message sent successfully",
    data: result,
  });
};