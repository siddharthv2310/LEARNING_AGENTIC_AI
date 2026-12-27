import { AppError } from "../utils/appError.js";
import { env } from "../config/env.js";

interface AIChatResponse {
  reply: string;
}

export const generateAIResponse = async (
  message: string,
  conversationId: string
): Promise<string> => {
  let response: Response;

  try {
    response = await fetch(`${env.AI_SERVICE_URL}/api/chat`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        message,
        thread_id: conversationId,
      }),
      signal: AbortSignal.timeout(60000),
    });
  } catch (error) {
    console.error("AI service connection error:", error);
    throw new AppError(503, "AI service is currently unavailable");
  }

  if (!response.ok) {
    const errorBody = await response.text().catch(() => "");
    console.error("AI service error:", response.status, errorBody);

    throw new AppError(502, "Failed to generate AI response");
  }

  let data: AIChatResponse;

  try {
    data = (await response.json()) as AIChatResponse;
  } catch {
    throw new AppError(502, "Invalid response from AI service");
  }

  if (typeof data.reply !== "string" || !data.reply.trim()) {
    throw new AppError(502, "AI service returned an empty response");
  }

  return data.reply.trim();
};