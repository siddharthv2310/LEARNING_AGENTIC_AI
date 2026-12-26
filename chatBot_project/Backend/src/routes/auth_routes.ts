import { Router } from "express";
import {register,login,logout,me, } from"../controllers/auth_controller.js";
import { authenticate } from "../middleware/auth_middleware.js";
import { validate } from "../middleware/validate_middleware.js";
import {registerSchema,loginSchema,} from "../validators/auth_validators.js";
import { asyncHandler } from "../utils/asyncHandler.js";

const router = Router();

router.post(
  "/register",
  validate(registerSchema),
  asyncHandler(register)
);

router.post(
  "/login",
  validate(loginSchema),
  asyncHandler(login)
);

router.post(
  "/logout",
  asyncHandler(logout)
);

router.get(
  "/me",
  authenticate,
  asyncHandler(me)
);

export default router;