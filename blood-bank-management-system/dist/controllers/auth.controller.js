import { asyncHandler } from "../utils/asyncHandler.js";
import { authService } from "../services/auth.service.js";
export const registerDonor = asyncHandler(async (req, res) => {
    const { user, tokens } = await authService.registerDonor(req.body);
    res.status(201).json({ message: "Donor registered", errors: [], data: { user: authService.sanitizeUser(user), tokens } });
});
export const registerHospital = asyncHandler(async (req, res) => {
    const { user, tokens } = await authService.registerHospital(req.body);
    res.status(201).json({ message: "Hospital registered", errors: [], data: { user: authService.sanitizeUser(user), tokens } });
});
export const registerAdmin = asyncHandler(async (req, res) => {
    const { email, password } = req.body;
    const { user, tokens } = await authService.registerAdmin(email, password);
    res.status(201).json({ message: "Admin registered", errors: [], data: { user: authService.sanitizeUser(user), tokens } });
});
export const login = asyncHandler(async (req, res) => {
    const { user, tokens } = await authService.login(req.body.email, req.body.password);
    res.status(200).json({ message: "Login successful", errors: [], data: { user: authService.sanitizeUser(user), tokens } });
});
export const refresh = asyncHandler(async (req, res) => {
    const tokens = await authService.refresh(req.body.refreshToken);
    res.status(200).json({ message: "Token refreshed", errors: [], data: { tokens } });
});
export const logout = asyncHandler(async (req, res) => {
    await authService.logout(req.body.refreshToken);
    res.status(200).json({ message: "Logged out", errors: [], data: null });
});
//# sourceMappingURL=auth.controller.js.map