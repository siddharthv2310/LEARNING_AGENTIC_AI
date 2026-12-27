import { Router } from "express";

import {
  createConversationController,
  getConversationsController,
  getMessagesController,
  updateConversationController,
  deleteConversationController,
} from "../controllers/conversation_controller.js";

import { authenticate } from "../middleware/auth_middleware.js";
import { validate } from "../middleware/validate_middleware.js";

import {
  createConversationSchema,
  updateConversationSchema,
} from "../validators/conversation_validator.js";

import { asyncHandler } from "../utils/asyncHandler.js";

const router = Router();

router.use(authenticate);

router.get(
  "/",
  asyncHandler(getConversationsController)
);

router.post(
  "/",
  validate(createConversationSchema),
  asyncHandler(createConversationController)
);

router.get(
  "/:conversationId/messages",
  asyncHandler(getMessagesController)
);

router.patch(
  "/:conversationId",
  validate(updateConversationSchema),
  asyncHandler(updateConversationController)
);

router.delete(
  "/:conversationId",
  asyncHandler(deleteConversationController)
);

export default router;