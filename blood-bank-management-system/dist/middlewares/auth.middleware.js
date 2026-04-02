import { verifyAccessToken } from "../utils/jwt.js";
import { ApiError } from "../utils/apiError.js";
export function authenticate(req, _res, next) {
    const header = req.headers.authorization;
    if (!header?.startsWith("Bearer "))
        return next(new ApiError(401, "Unauthorized"));
    const token = header.slice("Bearer ".length);
    try {
        const payload = verifyAccessToken(token);
        req.user = { id: payload.sub, role: payload.role };
        next();
    }
    catch {
        next(new ApiError(401, "Invalid or expired token"));
    }
}
export function authorize(...roles) {
    return (req, _res, next) => {
        if (!req.user)
            return next(new ApiError(401, "Unauthorized"));
        if (!roles.includes(req.user.role))
            return next(new ApiError(403, "Forbidden"));
        next();
    };
}
//# sourceMappingURL=auth.middleware.js.map