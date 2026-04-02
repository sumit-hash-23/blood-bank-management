import { env } from "../config/env.js";
import jwt from "jsonwebtoken";
import { Role } from "../constants/Role.js";

export type AccessPayload = { sub: string; role: Role };
export type RefreshPayload = { sub: string; role: Role; jti: string };

export const signAccessToken = (userId: string, role: Role) =>
  jwt.sign({ sub: userId, role } satisfies AccessPayload, env.JWT_ACCESS_SECRET, {
    expiresIn: env.JWT_ACCESS_EXPIRES_IN,
  });

export const signRefreshToken = (userId: string, role: Role, jti: string) =>
  jwt.sign({ sub: userId, role, jti } satisfies RefreshPayload, env.JWT_REFRESH_SECRET, {
    expiresIn: env.JWT_REFRESH_EXPIRES_IN,
  });

export const verifyAccessToken = (token: string) =>
  jwt.verify(token, env.JWT_ACCESS_SECRET) as AccessPayload;

export const verifyRefreshToken = (token: string) =>
  jwt.verify(token, env.JWT_REFRESH_SECRET) as RefreshPayload;
