import { Router } from "express";

import { sendMessageController } from "../controllers/message_controller.js";
import { authenticate } from "../middleware/auth_middleware.js";
import { validate } from "../middleware/validate_middleware.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { sendMessageSchema } from "../validators/message_validator.js";

const router = Router();

router.use(authenticate);

router.post(
  "/:conversationId/messages",
  validate(sendMessageSchema),
  asyncHandler(sendMessageController)
);

export default router;