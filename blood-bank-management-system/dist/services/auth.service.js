import { env } from "../config/env.js";
import { authRepo } from "../repositories/auth.repository.js";
import { ApiError } from "../utils/apiError.js";
import { signAccessToken, signRefreshToken, verifyRefreshToken } from "../utils/jwt.js";
import { hashPassword, verifyPassword } from "../utils/password.js";
import { sha256 } from "../utils/tokenHash.js";
import jwt from "jsonwebtoken";
function refreshExpiryDate() {
    const decoded = jwt.decode(jwt.sign({}, env.JWT_REFRESH_SECRET, { expiresIn: env.JWT_REFRESH_EXPIRES_IN }));
    return decoded?.exp ? new Date(decoded.exp * 1000) : new Date(Date.now() + 7 * 86400 * 1000);
}
export const authService = {
    sanitizeUser(user) {
        return {
            id: user.id,
            email: user.email,
            role: user.role,
            donorProfile: user.donorProfile ?? null,
            hospitalProfile: user.hospitalProfile ?? null,
            createdAt: user.createdAt,
            updatedAt: user.updatedAt,
        };
    },
    async registerDonor(input) {
        const exists = await authRepo.findUserByEmail(input.email);
        if (exists)
            throw new ApiError(400, "Email already registered");
        const passwordHash = await hashPassword(input.password);
        const user = await authRepo.createDonorUser({ ...input, passwordHash });
        return this.issueTokens(user.id, user.role, true).then((tokens) => ({ user, tokens }));
    },
    async registerHospital(input) {
        const exists = await authRepo.findUserByEmail(input.email);
        if (exists)
            throw new ApiError(400, "Email already registered");
        const passwordHash = await hashPassword(input.password);
        const user = await authRepo.createHospitalUser({ ...input, passwordHash });
        return this.issueTokens(user.id, user.role, true).then((tokens) => ({ user, tokens }));
    },
    async registerAdmin(email, password) {
        if (!env.ADMIN_REGISTRATION_ENABLED)
            throw new ApiError(403, "Admin registration is disabled");
        const exists = await authRepo.findUserByEmail(email);
        if (exists)
            throw new ApiError(400, "Email already registered");
        const passwordHash = await hashPassword(password);
        const user = await authRepo.createAdminUser(email, passwordHash);
        return this.issueTokens(user.id, user.role, true).then((tokens) => ({ user, tokens }));
    },
    async login(email, password) {
        const user = await authRepo.findUserByEmail(email);
        if (!user)
            throw new ApiError(401, "Invalid credentials");
        const ok = await verifyPassword(password, user.passwordHash);
        if (!ok)
            throw new ApiError(401, "Invalid credentials");
        const tokens = await this.issueTokens(user.id, user.role, true);
        return { user, tokens };
    },
    async refresh(refreshToken) {
        let payload;
        try {
            payload = verifyRefreshToken(refreshToken);
        }
        catch {
            throw new ApiError(401, "Invalid or expired refresh token");
        }
        const tokenHash = sha256(refreshToken);
        const stored = await authRepo.findRefreshToken(payload.sub, tokenHash);
        if (!stored)
            throw new ApiError(401, "Refresh token revoked or not found");
        await authRepo.revokeRefreshToken(stored.id);
        const tokens = await this.issueTokens(payload.sub, payload.role, true);
        return tokens;
    },
    async logout(refreshToken) {
        let payload;
        try {
            payload = verifyRefreshToken(refreshToken);
        }
        catch {
            return;
        }
        const tokenHash = sha256(refreshToken);
        const stored = await authRepo.findRefreshToken(payload.sub, tokenHash);
        if (stored)
            await authRepo.revokeRefreshToken(stored.id);
    },
    async issueTokens(userId, role, persistRefresh) {
        const accessToken = signAccessToken(userId, role);
        const jti = `${userId}.${Date.now()}.${Math.random().toString(16).slice(2)}`;
        const refreshToken = signRefreshToken(userId, role, jti);
        if (persistRefresh) {
            await authRepo.createRefreshToken(userId, sha256(refreshToken), refreshExpiryDate());
        }
        return { accessToken, refreshToken };
    },
};
//# sourceMappingURL=auth.service.js.map