import { registry } from "./registry.js";
import { loginSchema, logoutSchema, refreshSchema, registerAdminSchema, registerDonorSchema, registerHospitalSchema } from "../validators/auth.validator.js";
const RegisterDonorBody = registerDonorSchema.shape.body;
const RegisterHospitalBody = registerHospitalSchema.shape.body;
const RegisterAdminBody = registerAdminSchema.shape.body;
const LoginBody = loginSchema.shape.body;
const RefreshBody = refreshSchema.shape.body;
const LogoutBody = logoutSchema.shape.body;
registry.register("RegisterDonorBody", RegisterDonorBody);
registry.register("RegisterHospitalBody", RegisterHospitalBody);
registry.register("RegisterAdminBody", RegisterAdminBody);
registry.register("LoginBody", LoginBody);
registry.register("RefreshBody", RefreshBody);
registry.register("LogoutBody", LogoutBody);
export const AUTH_BASE = "/api/v1/auth";
registry.registerPath({
    method: "post",
    path: `${AUTH_BASE}/register/donor`,
    tags: ["Auth"],
    summary: "Register a donor",
    request: {
        body: {
            content: {
                "application/json": { schema: RegisterDonorBody },
            },
        },
    },
    responses: { 201: { description: "Created" } },
});
registry.registerPath({
    method: "post",
    path: `${AUTH_BASE}/register/hospital`,
    tags: ["Auth"],
    summary: "Register a hospital",
    request: {
        body: {
            content: {
                "application/json": { schema: RegisterHospitalBody },
            },
        },
    },
    responses: { 201: { description: "Created" } },
});
registry.registerPath({
    method: "post",
    path: `${AUTH_BASE}/register/admin`,
    tags: ["Auth"],
    summary: "Register a admin",
    request: {
        body: {
            content: {
                "application/json": { schema: RegisterAdminBody },
            },
        },
    },
    responses: { 201: { description: "Created" } },
});
registry.registerPath({
    method: "post",
    path: `${AUTH_BASE}/login`,
    tags: ["Auth"],
    summary: "Login",
    request: {
        body: {
            content: {
                "application/json": { schema: LoginBody },
            },
        },
    },
    responses: { 200: { description: "ok" } },
});
registry.registerPath({
    method: "post",
    path: `${AUTH_BASE}/refresh`,
    tags: ["Auth"],
    summary: "Refresh token",
    request: {
        body: {
            content: {
                "application/json": { schema: RefreshBody },
            },
        },
    },
    responses: { 200: { description: "ok" } },
});
registry.registerPath({
    method: "post",
    path: `${AUTH_BASE}/logout`,
    tags: ["Auth"],
    summary: "Logout",
    request: {
        body: {
            content: {
                "application/json": { schema: LogoutBody },
            },
        },
    },
    responses: { 201: { description: "Ok" } },
});
//# sourceMappingURL=auth.openapi.js.map