import dotenv from "dotenv";
dotenv.config();
const must = (k) => {
    const v = process.env[k];
    if (!v)
        throw new Error(`Missing env: ${k}`);
    return v;
};
export const env = {
    PORT: Number(process.env.PORT || 3000),
    DATABASE_URL: must("DATABASE_URL"),
    JWT_REFRESH_SECRET: must("JWT_REFRESH_SECRET"),
    JWT_ACCESS_SECRET: must("JWT_ACCESS_SECRET"),
    JWT_ACCESS_EXPIRES_IN: (process.env.JWT_ACCESS_EXPIRES_IN || "15m"),
    JWT_REFRESH_EXPIRES_IN: process.env.JWT_REFRESH_EXPIRES_IN || "7d",
    ADMIN_REGISTRATION_ENABLED: (process.env.ADMIN_REGISTRATION_ENABLED || "false") === "true",
};
//# sourceMappingURL=env.js.map