import type { Request, Response } from "express";
import { registerUser , loginUser,getCurrentUser,} from "../services/auth_services.js";
import { AppError } from "../utils/appError.js";
import { env } from "../config/env.js";

const COOKIE_NAME = "accessToken";
const COOKIE_MAX_AGE = 15 * 60 * 1000;

const cookieOptions = {
  httpOnly: true,
  secure: env.NODE_ENV === "production",
  sameSite: "lax" as const,
  path: "/",
  maxAge: COOKIE_MAX_AGE,
};

const setAuthCookie = (res: Response, token: string) => {
  res.cookie(COOKIE_NAME, token, cookieOptions);
};

export const register = async (req: Request, res: Response) => {
  const result = await registerUser(req.body);

  setAuthCookie(res, result.token);

  res.status(201).json({
    success: true,
    message: "Account created successfully",
    data: {
      user: result.user,
    },
  });
};

export const login = async (req: Request, res: Response) => {
  const result = await loginUser(req.body);

  setAuthCookie(res, result.token);

  res.status(200).json({
    success: true,
    message: "Login successful",
    data: {
      user: result.user,
    },
  });
};

export const logout = async (_req: Request, res: Response) => {
  res.clearCookie(COOKIE_NAME, {
    httpOnly: true,
    secure: env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
  });

  res.status(200).json({
    success: true,
    message: "Logged out successfully",
  });
};

export const me = async (req: Request, res: Response) => {
  if (!req.userId) {
    throw new AppError(401, "Authentication required");
  }

  const user = await getCurrentUser(req.userId);

  res.status(200).json({
    success: true,
    data: { user },
  });
};