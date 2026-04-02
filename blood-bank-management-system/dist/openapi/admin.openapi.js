import { adminCompleteAppointmentSchema, adminDecideRequestSchema, adminListAppointmentsSchema, adminListRequestsSchema } from "../validators/admin.validator.js";
import { registry } from "./registry.js";
export const ADMIN_BASE = "/api/v1/admin";
const AdminListRequestsQuery = adminListRequestsSchema.shape.query;
const AdminDecideRequestParams = adminDecideRequestSchema.shape.params;
const AdminListAppointmentsQuery = adminListAppointmentsSchema.shape.query;
const AdminCompleteAppointmentParams = adminCompleteAppointmentSchema.shape.params;
const AdminCompleteAppointmentBody = adminCompleteAppointmentSchema.shape.body;
registry.register("AdminListRequestsQuery", AdminListRequestsQuery);
registry.register("AdminDecideRequestParams", AdminDecideRequestParams);
registry.register("AdminListAppointmentsQuery", AdminListAppointmentsQuery);
registry.register("AdminCompleteAppointmentParams", AdminCompleteAppointmentParams);
registry.register("AdminCompleteAppointmentBody", AdminCompleteAppointmentBody);
// Stock
registry.registerPath({
    method: "get",
    path: `${ADMIN_BASE}/stock`,
    tags: ["Admin"],
    summary: "Get blood stock",
    security: [{ bearerAuth: [] }],
    responses: { 200: { description: "OK" } },
});
registry.registerPath({
    method: "get",
    path: `${ADMIN_BASE}/stock/movements`,
    tags: ["Admin"],
    summary: "List stock movements",
    security: [{ bearerAuth: [] }],
    responses: { 200: { description: "OK" } },
});
// Requests
registry.registerPath({
    method: "get",
    path: `${ADMIN_BASE}/requests`,
    tags: ["Admin"],
    summary: "List blood requests",
    security: [{ bearerAuth: [] }],
    request: {
        query: AdminListRequestsQuery,
    },
    responses: { 200: { description: "OK" } },
});
registry.registerPath({
    method: "post",
    path: `${ADMIN_BASE}/requests/{id}/approve`,
    tags: ["Admin"],
    summary: "Approve a request",
    security: [{ bearerAuth: [] }],
    request: {
        params: AdminDecideRequestParams,
    },
    responses: { 200: { description: "OK" } },
});
registry.registerPath({
    method: "post",
    path: `${ADMIN_BASE}/requests/{id}/reject`,
    tags: ["Admin"],
    summary: "Reject a request",
    security: [{ bearerAuth: [] }],
    request: {
        params: AdminDecideRequestParams,
    },
    responses: { 200: { description: "OK" } },
});
// Appointments
registry.registerPath({
    method: "get",
    path: `${ADMIN_BASE}/appointments`,
    tags: ["Admin"],
    summary: "List appointments",
    security: [{ bearerAuth: [] }],
    request: {
        query: AdminListAppointmentsQuery,
    },
    responses: { 200: { description: "OK" } },
});
registry.registerPath({
    method: "post",
    path: `${ADMIN_BASE}/appointments/{id}/complete`,
    tags: ["Admin"],
    summary: "Complete appointment (creates donation, updates stock)",
    security: [{ bearerAuth: [] }],
    request: {
        params: AdminCompleteAppointmentParams,
        body: {
            content: {
                "application/json": { schema: AdminCompleteAppointmentBody },
            },
        },
    },
    responses: { 200: { description: "OK" } },
});
//# sourceMappingURL=admin.openapi.js.map