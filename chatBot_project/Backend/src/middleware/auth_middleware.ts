import type { RequestHandler } from "express";
import jwt from "jsonwebtoken";
import { env } from "../config/env.js";
import { AppError } from "../utils/appError.js";

export const authenticate: RequestHandler = (req, _res, next) => {
  const token = req.cookies?.accessToken;

  if (!token) {
    next(new AppError(401, "Authentication required"));
    return;
  }

  try {
    const decoded = jwt.verify(token, env.JWT_ACCESS_SECRET, {
      issuer: "neura-api",
      audience: "neura-client",
    });

    if (
      typeof decoded === "string" ||
      typeof decoded.sub !== "string"
    ) {
      throw new AppError(401, "Invalid authentication token");
    }

    req.userId = decoded.sub;
    next();
  } catch {
    next(new AppError(401, "Invalid or expired authentication token"));
  }
};