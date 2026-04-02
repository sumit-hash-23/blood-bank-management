import { env } from "../config/env.js";
import jwt from "jsonwebtoken";
export const signAccessToken = (userId, role) => jwt.sign({ sub: userId, role }, env.JWT_ACCESS_SECRET, {
    expiresIn: env.JWT_ACCESS_EXPIRES_IN,
});
export const signRefreshToken = (userId, role, jti) => jwt.sign({ sub: userId, role, jti }, env.JWT_REFRESH_SECRET, {
    expiresIn: env.JWT_REFRESH_EXPIRES_IN,
});
export const verifyAccessToken = (token) => jwt.verify(token, env.JWT_ACCESS_SECRET);
export const verifyRefreshToken = (token) => jwt.verify(token, env.JWT_REFRESH_SECRET);
//# sourceMappingURL=jwt.js.map